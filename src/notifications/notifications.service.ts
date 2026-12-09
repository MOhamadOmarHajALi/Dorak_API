import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { Prisma } from '../generated/prisma/client.js';
import type { NotificationType } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationsGateway } from './notifications.getway.js';
import { ListNotificationsQuery } from './dto/list-notifications.dto.js';

export interface NotifyInput {
  type: NotificationType;
  title: string;
  body: string;
  data?: Prisma.InputJsonValue;
}

@Injectable()
export class NotificationsService {
  private readonly log = new Logger(NotificationsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: NotificationsGateway,
  ) {}

  /** لا ترمي أبداً: فشل الإشعار يجب ألا يُفشل الطلب */
  async notifyUser(userId: string, input: NotifyInput) {
    try {
      const n = await this.prisma.notification.create({ data: { userId, ...input } });
      this.gateway.emitToUser(userId, n);
    } catch (e) {
      this.log.error(`notifyUser failed: ${(e as Error).message}`);
    }
  }

  async notifyAdmins(input: NotifyInput) {
    try {
      const admins = await this.prisma.user.findMany({
        where: { role: 'admin', deletedAt: null },
        select: { id: true },
      });
      if (admins.length === 0) return;

      const rows = await this.prisma.notification.createManyAndReturn({
        data: admins.map((a) => ({ userId: a.id, ...input })),
      });
      for (const n of rows) this.gateway.emitToUser(n.userId, n);
    } catch (e) {
      this.log.error(`notifyAdmins failed: ${(e as Error).message}`);
    }
  }

  async list(userId: string, q: ListNotificationsQuery) {
    const where: Prisma.NotificationWhereInput = {
      userId,
      ...(q.unread === 'true' && { readAt: null }),
    };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.notification.findMany({ where, orderBy: { createdAt: 'desc' }, ...toSkipTake(q) }),
      this.prisma.notification.count({ where }),
    ]);
    return paginated(items, total, q);
  }

  async unreadCount(userId: string) {
    return { count: await this.prisma.notification.count({ where: { userId, readAt: null } }) };
  }

  async markRead(userId: string, id: string) {
    const r = await this.prisma.notification.updateMany({
      where: { id, userId, readAt: null },
      data: { readAt: new Date() },
    });
    return { updated: r.count };
  }

  async markAllRead(userId: string) {
    const r = await this.prisma.notification.updateMany({
      where: { userId, readAt: null },
      data: { readAt: new Date() },
    });
    return { updated: r.count };
  }
  async findOne(userId: string, id: string) {
  const n = await this.prisma.notification.findFirst({ where: { id, userId } });
  if (!n) {
    throw new NotFoundException({ code: 'notification_not_found', message: 'الإشعار غير موجود' });
  }
  return n;
}
}