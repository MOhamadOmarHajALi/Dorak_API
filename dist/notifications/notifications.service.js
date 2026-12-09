var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationsService_1;
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationsGateway } from './notifications.getway.js';
let NotificationsService = NotificationsService_1 = class NotificationsService {
    prisma;
    gateway;
    log = new Logger(NotificationsService_1.name);
    constructor(prisma, gateway) {
        this.prisma = prisma;
        this.gateway = gateway;
    }
    async notifyUser(userId, input) {
        try {
            const n = await this.prisma.notification.create({ data: { userId, ...input } });
            this.gateway.emitToUser(userId, n);
        }
        catch (e) {
            this.log.error(`notifyUser failed: ${e.message}`);
        }
    }
    async notifyAdmins(input) {
        try {
            const admins = await this.prisma.user.findMany({
                where: { role: 'admin', deletedAt: null },
                select: { id: true },
            });
            if (admins.length === 0)
                return;
            const rows = await this.prisma.notification.createManyAndReturn({
                data: admins.map((a) => ({ userId: a.id, ...input })),
            });
            for (const n of rows)
                this.gateway.emitToUser(n.userId, n);
        }
        catch (e) {
            this.log.error(`notifyAdmins failed: ${e.message}`);
        }
    }
    async list(userId, q) {
        const where = {
            userId,
            ...(q.unread === 'true' && { readAt: null }),
        };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.notification.findMany({ where, orderBy: { createdAt: 'desc' }, ...toSkipTake(q) }),
            this.prisma.notification.count({ where }),
        ]);
        return paginated(items, total, q);
    }
    async unreadCount(userId) {
        return { count: await this.prisma.notification.count({ where: { userId, readAt: null } }) };
    }
    async markRead(userId, id) {
        const r = await this.prisma.notification.updateMany({
            where: { id, userId, readAt: null },
            data: { readAt: new Date() },
        });
        return { updated: r.count };
    }
    async markAllRead(userId) {
        const r = await this.prisma.notification.updateMany({
            where: { userId, readAt: null },
            data: { readAt: new Date() },
        });
        return { updated: r.count };
    }
    async findOne(userId, id) {
        const n = await this.prisma.notification.findFirst({ where: { id, userId } });
        if (!n) {
            throw new NotFoundException({ code: 'notification_not_found', message: 'الإشعار غير موجود' });
        }
        return n;
    }
};
NotificationsService = NotificationsService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        NotificationsGateway])
], NotificationsService);
export { NotificationsService };
//# sourceMappingURL=notifications.service.js.map