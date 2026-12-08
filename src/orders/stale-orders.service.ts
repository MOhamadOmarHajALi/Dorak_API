import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import { orderNumber } from './orders.constants.js';

// الساعة بالميلي ثانية
const HOUR = 60 * 60 * 1000;


@Injectable()
export class StaleOrdersService implements OnModuleInit, OnModuleDestroy {
  [x: string]: any;
  private readonly log = new Logger(StaleOrdersService.name);

  private timer?: NodeJS.Timeout;
  private unpaidTimer?: NodeJS.Timeout;
  private readonly unpaidMinutes: number;

  private readonly maxAgeHours: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
    config: ConfigService,
  ) {
  this.maxAgeHours = Number(config.get('PENDING_AUTO_CANCEL_HOURS') ?? 48);
  this.unpaidMinutes = Number(config.get('UNPAID_CANCEL_MINUTES') ?? 30);
}

  // تشغيل الفحص عند بدء التطبيق
onModuleInit() {
  this.unpaidTimer = setInterval(() => {
    this.cancelUnpaid().catch((e) => this.log.error(e));
  }, 10 * 60_000);
  this.unpaidTimer.unref();

  if (this.maxAgeHours <= 0) return;

    this.timer = setInterval(() => {
      this.cancelStale().catch((error: any) => {
        this.log.error(error);
      });
    }, HOUR);

    this.timer.unref();
  }

  // إيقاف المؤقت عند إغلاق التطبيق
onModuleDestroy() {
  if (this.timer) clearInterval(this.timer);
  if (this.unpaidTimer) clearInterval(this.unpaidTimer);
}

  // إلغاء الطلبات التي تجاوزت المدة المحددة
async cancelUnpaid() {
  const cutoff = new Date(Date.now() - this.unpaidMinutes * 60_000);
  const orders = await this.prisma.order.findMany({
    where: { status: 'Awaiting_Payment', createdAt: { lt: cutoff } },
    select: { id: true, userId: true, seq: true },
    take: 200,
  });

  for (const o of orders) {
    const cancelled = await this.prisma.$transaction(async (tx) => {
      const r = await tx.order.updateMany({
        where: { id: o.id, status: 'Awaiting_Payment' },
        data: { status: 'Cancelled' },
      });
      if (r.count === 0) return false;

      await tx.payment.updateMany({
        where: { orderId: o.id, status: 'pending' },
        data: { status: 'failed' },
      });
      const items = await tx.orderItem.findMany({ where: { orderId: o.id }, select: { productId: true } });
      for (const i of items) {
        await tx.product.update({
          where: { id: i.productId },
          data: { availableQuantity: { increment: 1 } },
        });
      }
      return true;
    });

    if (cancelled) {
      void this.notifications.notifyUser(o.userId, {
        type: 'PAYMENT_EXPIRED',
        title: 'انتهت مهلة الدفع',
        body: `أُلغي الطلب ${orderNumber(o.seq)} لعدم إتمام الدفع`,
        data: { orderId: o.id },
      });
    }
  }
}
}