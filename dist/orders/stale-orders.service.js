var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var StaleOrdersService_1;
import { Injectable, Logger, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import { orderNumber } from './orders.constants.js';
const HOUR = 60 * 60 * 1000;
let StaleOrdersService = StaleOrdersService_1 = class StaleOrdersService {
    prisma;
    notifications;
    log = new Logger(StaleOrdersService_1.name);
    timer;
    unpaidTimer;
    unpaidMinutes;
    maxAgeHours;
    constructor(prisma, notifications, config) {
        this.prisma = prisma;
        this.notifications = notifications;
        this.maxAgeHours = Number(config.get('PENDING_AUTO_CANCEL_HOURS') ?? 48);
        this.unpaidMinutes = Number(config.get('UNPAID_CANCEL_MINUTES') ?? 30);
    }
    onModuleInit() {
        this.unpaidTimer = setInterval(() => {
            this.cancelUnpaid().catch((e) => this.log.error(e));
        }, 10 * 60_000);
        this.unpaidTimer.unref();
        if (this.maxAgeHours <= 0)
            return;
        this.timer = setInterval(() => {
            this.cancelStale().catch((error) => {
                this.log.error(error);
            });
        }, HOUR);
        this.timer.unref();
    }
    onModuleDestroy() {
        if (this.timer)
            clearInterval(this.timer);
        if (this.unpaidTimer)
            clearInterval(this.unpaidTimer);
    }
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
                if (r.count === 0)
                    return false;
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
};
StaleOrdersService = StaleOrdersService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        NotificationsService,
        ConfigService])
], StaleOrdersService);
export { StaleOrdersService };
//# sourceMappingURL=stale-orders.service.js.map