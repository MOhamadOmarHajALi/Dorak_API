import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { SessionService } from '../auth/session.service.js';
import { GOVERNORATES } from '../common/config/governorates.js';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { Prisma } from '../generated/prisma/client.js';
import { ACTIVE_STATUSES, orderNumber } from '../orders/orders.constants.js';
import { kindOf } from '../orders/orders.mapper.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ListUsersQuery } from './dto/users.dto.js';

const NOT_FOUND = { code: 'user_not_found', message: 'المستخدم غير موجود' };
const num = (d: Prisma.Decimal) => d.toNumber();

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService, private readonly sessions: SessionService) {}

  async list(q: ListUsersQuery) {
    const where: Prisma.UserWhereInput = {
      role: 'customer',
      deletedAt: null,
      ...(q.governorate && { governorate: q.governorate }),
      ...(q.q && {
        OR: [
          { firstName: { contains: q.q, mode: 'insensitive' } },
          { lastName: { contains: q.q, mode: 'insensitive' } },
          { phone: { contains: q.q } },
          { email: { contains: q.q, mode: 'insensitive' } },
        ],
      }),
    };

    const [rows, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where, orderBy: { createdAt: 'desc' }, ...toSkipTake(q),
        select: { id: true, firstName: true, lastName: true, governorate: true, phone: true, email: true, createdAt: true },
      }),
      this.prisma.user.count({ where }),
    ]);

    const counters = await this.counters(rows.map((r) => r.id));
    const items = rows.map((u) => ({
      id: u.id,
      name: `${u.firstName} ${u.lastName}`,
      governorate: GOVERNORATES[u.governorate].nameAr,
      phone: u.phone,
      email: u.email,
      createdAt: u.createdAt,
      rentedCount: counters.get(u.id)?.rented ?? 0,
      purchasedCount: counters.get(u.id)?.purchased ?? 0,
    }));
    return paginated(items, total, q);
  }

  /** نفس تعريف السجل: عناصر الطلبات غير الملغاة (إيجار / شراء) */
  private async counters(userIds: string[]) {
    const map = new Map<string, { rented: number; purchased: number }>();
    if (!userIds.length) return map;

    const rows = await this.prisma.$queryRaw<{ userId: string; orderType: 'rent' | 'buy'; n: number }[]>`
      SELECT o."userId" AS "userId", o."orderType"::text AS "orderType", COUNT(*)::int AS n
      FROM "OrderItem" i
      JOIN "Order" o ON o.id = i."orderId"
      WHERE o."userId" = ANY(${userIds}::uuid[]) AND o."status" <> 'Cancelled'
      GROUP BY o."userId", o."orderType"`;

    for (const r of rows) {
      const c = map.get(r.userId) ?? { rented: 0, purchased: 0 };
      if (r.orderType === 'rent') c.rented = r.n; else c.purchased = r.n;
      map.set(r.userId, c);
    }
    return map;
  }

  async history(id: string) {
    const user = await this.prisma.user.findFirst({
      where: { id, role: 'customer', deletedAt: null },
      select: { id: true, firstName: true, lastName: true, governorate: true, phone: true },
    });
    if (!user) throw new NotFoundException(NOT_FOUND);

    const items = await this.prisma.orderItem.findMany({
      where: { order: { userId: id } },
      orderBy: { order: { createdAt: 'desc' } },
      take: 500,
      select: {
        id: true, snapshotTitle: true, unitPriceSnapshot: true,
        order: { select: { seq: true, orderType: true, orderSource: true, status: true, createdAt: true } },
      },
    });

    const rows = items.map((i) => ({
      id: i.id,
      orderNumber: orderNumber(i.order.seq),
      title: i.snapshotTitle,
      kind: kindOf(i.order),                    // rent | buy | buy_after_trial
      price: num(i.unitPriceSnapshot),
      status: i.order.status,
      createdAt: i.order.createdAt,
    }));

    return {
      user: {
        id: user.id, name: `${user.firstName} ${user.lastName}`,
        governorate: GOVERNORATES[user.governorate].nameAr, phone: user.phone,
      },
      rentedCount: rows.filter((r) => r.kind === 'rent' && r.status !== 'Cancelled').length,
      purchasedCount: rows.filter((r) => r.kind !== 'rent' && r.status !== 'Cancelled').length,
      rows,
    };
  }

  /** حذف ناعم: ينهي الجلسات فوراً، ويبقي الطلبات للسجل */
  async remove(id: string, actorId: string) {
    if (id === actorId) {
      throw new ConflictException({ code: 'cannot_delete_self', message: 'لا يمكنك حذف حسابك' });
    }
    const user = await this.prisma.user.findFirst({ where: { id, deletedAt: null }, select: { id: true, role: true } });
    if (!user) throw new NotFoundException(NOT_FOUND);
    if (user.role === 'admin') {
      throw new ConflictException({ code: 'cannot_delete_admin', message: 'لا يمكن حذف حساب مدير من هنا' });
    }

    const active = await this.prisma.order.count({ where: { userId: id, status: { in: ACTIVE_STATUSES } } });
    if (active > 0) {
      throw new ConflictException({
        code: 'user_has_active_orders', message: 'لا يمكن حذف مستخدم لديه طلبات نشطة', details: { activeOrders: active },
      });
    }

    await this.prisma.user.update({ where: { id }, data: { deletedAt: new Date() } });
    await this.sessions.revokeAll(id, 'admin');
  }
}