import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';

// الساعة بالميلي ثانية
const HOUR = 60 * 60 * 1000;

@Injectable()
export class StaleOrdersService implements OnModuleInit, OnModuleDestroy {
  private readonly log = new Logger(StaleOrdersService.name);

  private timer?: NodeJS.Timeout;

  private readonly maxAgeHours: number;

  constructor(
    private readonly prisma: PrismaService,
    config: ConfigService,
  ) {
    // المدة الافتراضية 48 ساعة
    this.maxAgeHours = Number(
      config.get('PENDING_AUTO_CANCEL_HOURS') ?? 48,
    );
  }

  // تشغيل الفحص عند بدء التطبيق
  onModuleInit() {
    // إذا كانت المدة صفر، نعطّل الإلغاء التلقائي
    if (this.maxAgeHours <= 0) return;

    this.timer = setInterval(() => {
      this.cancelStale().catch((error) => {
        this.log.error(error);
      });
    }, HOUR);

    this.timer.unref();
  }

  // إيقاف المؤقت عند إغلاق التطبيق
  onModuleDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  // إلغاء الطلبات التي تجاوزت المدة المحددة
  async cancelStale() {
    const cutoff = new Date(
      Date.now() - this.maxAgeHours * HOUR,
    );

    // جلب الطلبات القديمة التي ما زالت بانتظار التواصل
    const orders = await this.prisma.order.findMany({
      where: {
        status: 'Pending_Contact',
        createdAt: {
          lt: cutoff,
        },
      },
      select: {
        id: true,
      },
      take: 200,
    });

    let cancelled = 0;

    // معالجة كل طلب
    for (const order of orders) {
      await this.prisma.$transaction(async (tx) => {
        // جلب الطلب مع المنتجات الموجودة فيه
        const currentOrder = await tx.order.findUnique({
          where: {
            id: order.id,
          },
          include: {
            items: {
              select: {
                productId: true,
              },
            },
          },
        });

        if (!currentOrder) return;

        // إلغاء الطلب فقط إذا بقيت حالته Pending_Contact
        const result = await tx.order.updateMany({
          where: {
            id: order.id,
            status: 'Pending_Contact',
          },
          data: {
            status: 'Cancelled',
          },
        });

        // إذا لم يتم تحديث الطلب، لا نعيد المخزون
        if (result.count === 0) return;

        // إعادة المخزون فقط لطلبات catalog_cart
        if (currentOrder.orderSource === 'catalog_cart') {
          for (const item of currentOrder.items) {
            await tx.product.update({
              where: {
                id: item.productId,
              },
              data: {
                availableQuantity: {
                  increment: 1,
                },
              },
            });
          }
        }

        cancelled++;
      });
    }

    // تسجيل عدد الطلبات الملغاة
    if (cancelled > 0) {
      this.log.log(`أُلغي تلقائياً ${cancelled} طلب معلّق`);
    }

    return cancelled;
  }
}