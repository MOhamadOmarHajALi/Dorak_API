import { timingSafeEqual } from 'node:crypto';
import {
  ConflictException, Injectable, Logger, NotFoundException, UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma } from '../generated/prisma/client.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import { orderNumber } from '../orders/orders.constants.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NexiClient } from './nexi.client.js';
import type { NexiWebhook } from './payments.types.js';

const safeEqual = (a: string, b: string) =>
  a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

const NOT_FOUND = { code: 'order_not_found', message: 'الطلب غير موجود' };

@Injectable()
export class PaymentsService {
  private readonly log = new Logger(PaymentsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly nexi: NexiClient,
    private readonly config: ConfigService,
    private readonly notifications: NotificationsService,
  ) {}

  // ---------- العميل: بدء الدفع ----------
  async checkout(userId: string, orderId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { payment: true },
    });
    if (!order || !order.payment) throw new NotFoundException(NOT_FOUND);

    if (order.paymentMethod !== 'NEXI' || order.status !== 'Awaiting_Payment') {
      throw new ConflictException({ code: 'not_payable', message: 'هذا الطلب لا يحتاج إلى دفع إلكتروني' });
    }

    const front = this.config.getOrThrow<string>('FRONTEND_URL');
    const api = this.config.getOrThrow<string>('APP_PUBLIC_URL');
    const no = orderNumber(order.seq);
    const amount = Math.round(order.grandTotal.toNumber() * 100); // أصغر وحدة نقدية

    const res = await this.nexi.createPayment({
      order: {
        items: [{
          reference: no, name: `Dorak order ${no}`, quantity: 1, unit: 'pcs',
          unitPrice: amount, taxRate: 0, taxAmount: 0,
          grossTotalAmount: amount, netTotalAmount: amount,
        }],
        amount,
        currency: this.config.get<string>('NEXI_CURRENCY') ?? 'EUR',
        reference: no,
      },
      checkout: {
        integrationType: 'HostedPaymentPage',
        returnUrl: `${front}/orders/${order.id}/payment-result`,
        cancelUrl: `${front}/orders/${order.id}`,
        termsUrl: `${front}/terms`,
        charge: true,
      },
      notifications: {
        webhooks: [{
          eventName: 'payment.checkout.completed',
          url: `${api}/api/v1/payments/webhook`,
          authorization: this.config.getOrThrow<string>('NEXI_WEBHOOK_SECRET'),
        }],
      },
    });

    await this.prisma.payment.update({
      where: { orderId },
      data: { nexiPaymentId: res.paymentId },
    });

    return { checkoutUrl: res.hostedPaymentPageUrl };
  }

  // ---------- Nexi: webhook ----------
  async handleWebhook(authHeader: string | undefined, body: NexiWebhook) {
    const secret = this.config.getOrThrow<string>('NEXI_WEBHOOK_SECRET');
    if (!authHeader || !safeEqual(authHeader, secret)) throw new UnauthorizedException();

    // idempotency: نفس الحدث لا يُعالَج مرتين
    try {
      await this.prisma.webhookEvent.create({ data: { eventId: body.id } });
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') return { ok: true };
      throw e;
    }

    if (body.event !== 'payment.checkout.completed') return { ok: true };

    try {
      await this.markPaid(body.data.paymentId);
    } catch (e) {
      // نحذف السجل ليتمكن Nexi من إعادة المحاولة
      await this.prisma.webhookEvent.delete({ where: { eventId: body.id } }).catch(() => undefined);
      throw e;
    }
    return { ok: true };
  }

  private async markPaid(nexiPaymentId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { nexiPaymentId },
      include: { order: true },
    });
    if (!payment) {
      this.log.warn(`webhook for unknown payment ${nexiPaymentId}`);
      return;
    }
    if (payment.status === 'paid') return;

    // لا نثق بالـ webhook وحده: نتحقق من Nexi مباشرة
    const remote = await this.nexi.getPayment(nexiPaymentId);
    const no = orderNumber(payment.order.seq);
    const expected = Math.round(payment.amount.toNumber() * 100);
    const reserved = remote.payment.summary?.reservedAmount ?? 0;

    if (remote.payment.orderDetails?.reference !== no || reserved < expected) {
      this.log.error(`verification failed for ${no} (reserved=${reserved}, expected=${expected})`);
      return;
    }

    const moved = await this.prisma.$transaction(async (tx) => {
      await tx.payment.updateMany({
        where: { id: payment.id, status: 'pending' },
        data: { status: 'paid', paidAt: new Date() },
      });
      const r = await tx.order.updateMany({
        where: { id: payment.orderId, status: 'Awaiting_Payment' },
        data: { status: 'Pending_Contact' },
      });
      return r.count > 0;
    });

    if (moved) {
      void this.notifications.notifyUser(payment.order.userId, {
        type: 'PAYMENT_SUCCEEDED',
        title: 'تم الدفع بنجاح',
        body: `استلمنا دفعة الطلب ${no}، سنتواصل معك قريباً`,
        data: { orderId: payment.orderId },
      });
      void this.notifications.notifyAdmins({
        type: 'ORDER_CREATED',
        title: 'طلب جديد (مدفوع)',
        body: `الطلب ${no} مدفوع إلكترونياً`,
        data: { orderId: payment.orderId },
      });
    } else {
      // دُفع بعد أن أُلغي الطلب (انتهت المهلة): يلزم استرداد يدوي
      this.log.warn(`payment received for non-awaiting order ${no}`);
      void this.notifications.notifyAdmins({
        type: 'PAYMENT_SUCCEEDED',
        title: 'دفعة لطلب غير معلّق',
        body: `الطلب ${no} دُفع لكن حالته تغيّرت (ملغى غالباً). يلزم استرداد المبلغ`,
        data: { orderId: payment.orderId },
      });
    }
  }

  // ---------- الأدمن: تأكيد استلام النقد (COD) ----------
  async markCodCollected(orderId: string, adminId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { payment: true },
    });
    if (!order || !order.payment) throw new NotFoundException(NOT_FOUND);

    if (order.paymentMethod !== 'COD') {
      throw new ConflictException({ code: 'not_cod', message: 'هذا الطلب ليس دفعاً نقدياً' });
    }
    if (!['Out_for_Delivery', 'Rental_Active', 'Purchased_Completed'].includes(order.status)) {
      throw new ConflictException({ code: 'not_delivered_yet', message: 'يُؤكَّد الاستلام عند التسليم' });
    }

    const now = new Date();
    const r = await this.prisma.payment.updateMany({
      where: { orderId, status: 'pending' },
      data: { status: 'paid', paidAt: now, collectedAt: now, collectedById: adminId },
    });
    if (r.count === 0) {
      throw new ConflictException({ code: 'already_collected', message: 'سبق تأكيد استلام المبلغ' });
    }
    return { ok: true };
  }
}