import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';

const HOUR = 3_600_000;

@Injectable()
export class StaleOrdersService implements OnModuleInit, OnModuleDestroy {
  private readonly log = new Logger(StaleOrdersService.name);
  private timer?: NodeJS.Timeout;
  private readonly maxAgeHours: number;

  constructor(private readonly prisma: PrismaService, config: ConfigService) {
    this.maxAgeHours = Number(config.get('PENDING_AUTO_CANCEL_HOURS') ?? 48);
  }

  onModuleInit() {
    if (this.maxAgeHours <= 0) return;                         // 0 = معطّل
    const run = () => this.cancelStale().catch((e) => this.log.error(e));
    this.timer = setInterval(run, HOUR);
    this.timer.unref();
  }
  onModuleDestroy() { if (this.timer) clearInterval(this.timer); }

  /** يلغي الطلبات التي بقيت بانتظار التواصل أكثر من المدة، ويعيد مخزونها مرة واحدة */
  async cancelStale() {
    const cutoff = new Date(Date.now() - this.maxAgeHours * HOUR);
    const stale = await this.prisma.order.findMany({
      where: { status: 'Pending_Contact', createdAt: { lt: cutoff } },
      select: { id: true },
      take: 200,
    });

    let cancelled = 0;
    for (const { id } of stale) {
      await this.prisma.$transaction(async (tx) => {
        const o = await tx.order.findUnique({ where: { id }, include: { items: { select: { productId: true } } } });
        if (!o) return;
        // حارس التزامن: لا ينجح إن غيّره الأدمن في اللحظة نفسها
        const { count } = await tx.order.updateMany({ where: { id, status: 'Pending_Contact' }, data: { status: 'Cancelled' } });
        if (count === 0) return;
        if (o.orderSource === 'catalog_cart') {                  // وحدها خصمت من المخزون
          for (const i of o.items) {
            await tx.product.update({ where: { id: i.productId }, data: { availableQuantity: { increment: 1 } } });
          }
        }
        cancelled++;
      });
    }
    if (cancelled) this.log.log(`أُلغي تلقائياً ${cancelled} طلب معلّق`);
    return cancelled;
  }
}