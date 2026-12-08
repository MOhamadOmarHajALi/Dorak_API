var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { SessionService } from '../auth/session.service.js';
import { GOVERNORATES } from '../common/config/governorates.js';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { ACTIVE_STATUSES, orderNumber } from '../orders/orders.constants.js';
import { kindOf } from '../orders/orders.mapper.js';
import { PrismaService } from '../prisma/prisma.service.js';
const NOT_FOUND = {
    code: 'user_not_found',
    message: 'المستخدم غير موجود',
};
let UsersService = class UsersService {
    prisma;
    sessions;
    constructor(prisma, sessions) {
        this.prisma = prisma;
        this.sessions = sessions;
    }
    async list(q) {
        const where = {
            role: 'customer',
            deletedAt: null,
        };
        if (q.governorate) {
            where.governorate = q.governorate;
        }
        if (q.q) {
            where.OR = [
                { firstName: { contains: q.q, mode: 'insensitive' } },
                { lastName: { contains: q.q, mode: 'insensitive' } },
                { phone: { contains: q.q } },
                { email: { contains: q.q, mode: 'insensitive' } },
            ];
        }
        const [users, total] = await this.prisma.$transaction([
            this.prisma.user.findMany({
                where,
                orderBy: { createdAt: 'desc' },
                ...toSkipTake(q),
                select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    governorate: true,
                    phone: true,
                    email: true,
                    createdAt: true,
                },
            }),
            this.prisma.user.count({ where }),
        ]);
        const counters = await this.counters(users.map((user) => user.id));
        const items = users.map((user) => {
            const counts = counters.get(user.id);
            return {
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                governorate: GOVERNORATES[user.governorate].nameAr,
                phone: user.phone,
                email: user.email,
                createdAt: user.createdAt,
                rentedCount: counts?.rented ?? 0,
                purchasedCount: counts?.purchased ?? 0,
            };
        });
        return paginated(items, total, q);
    }
    async counters(userIds) {
        const result = new Map();
        if (userIds.length === 0) {
            return result;
        }
        const rows = await this.prisma.$queryRaw `
      SELECT
        o."userId" AS "userId",
        o."orderType"::text AS "orderType",
        COUNT(*)::int AS n
      FROM "OrderItem" i
      JOIN "Order" o ON o.id = i."orderId"
      WHERE
        o."userId" = ANY(${userIds}::uuid[])
        AND o."status" <> 'Cancelled'
      GROUP BY o."userId", o."orderType"
    `;
        for (const row of rows) {
            const counts = result.get(row.userId) ?? {
                rented: 0,
                purchased: 0,
            };
            if (row.orderType === 'rent') {
                counts.rented = row.n;
            }
            else {
                counts.purchased = row.n;
            }
            result.set(row.userId, counts);
        }
        return result;
    }
    async history(id) {
        const user = await this.prisma.user.findFirst({
            where: {
                id,
                role: 'customer',
                deletedAt: null,
            },
            select: {
                id: true,
                firstName: true,
                lastName: true,
                governorate: true,
                phone: true,
            },
        });
        if (!user) {
            throw new NotFoundException(NOT_FOUND);
        }
        const items = await this.prisma.orderItem.findMany({
            where: {
                order: { userId: id },
            },
            orderBy: {
                order: { createdAt: 'desc' },
            },
            take: 500,
            select: {
                id: true,
                snapshotTitle: true,
                unitPriceSnapshot: true,
                order: {
                    select: {
                        seq: true,
                        orderType: true,
                        orderSource: true,
                        status: true,
                        createdAt: true,
                    },
                },
            },
        });
        const rows = items.map((item) => ({
            id: item.id,
            orderNumber: orderNumber(item.order.seq),
            title: item.snapshotTitle,
            kind: kindOf(item.order),
            price: item.unitPriceSnapshot.toNumber(),
            status: item.order.status,
            createdAt: item.order.createdAt,
        }));
        const rentedCount = rows.filter((row) => row.kind === 'rent' && row.status !== 'Cancelled').length;
        const purchasedCount = rows.filter((row) => row.kind !== 'rent' && row.status !== 'Cancelled').length;
        return {
            user: {
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                governorate: GOVERNORATES[user.governorate].nameAr,
                phone: user.phone,
            },
            rentedCount,
            purchasedCount,
            rows,
        };
    }
    async remove(id, actorId) {
        if (id === actorId) {
            throw new ConflictException({
                code: 'cannot_delete_self',
                message: 'لا يمكنك حذف حسابك',
            });
        }
        const user = await this.prisma.user.findFirst({
            where: {
                id,
                deletedAt: null,
            },
            select: {
                id: true,
                role: true,
            },
        });
        if (!user) {
            throw new NotFoundException(NOT_FOUND);
        }
        if (user.role === 'admin') {
            throw new ConflictException({
                code: 'cannot_delete_admin',
                message: 'لا يمكن حذف حساب مدير من هنا',
            });
        }
        const activeOrders = await this.prisma.order.count({
            where: {
                userId: id,
                status: { in: ACTIVE_STATUSES },
            },
        });
        if (activeOrders > 0) {
            throw new ConflictException({
                code: 'user_has_active_orders',
                message: 'لا يمكن حذف مستخدم لديه طلبات نشطة',
                details: { activeOrders },
            });
        }
        await this.prisma.user.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
        await this.sessions.revokeAll(id, 'admin');
    }
};
UsersService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        SessionService])
], UsersService);
export { UsersService };
//# sourceMappingURL=users.service.js.map