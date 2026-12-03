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
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
const HOUR = 3_600_000;
let StaleOrdersService = StaleOrdersService_1 = class StaleOrdersService {
    prisma;
    log = new Logger(StaleOrdersService_1.name);
    timer;
    maxAgeHours;
    constructor(prisma, config) {
        this.prisma = prisma;
        this.maxAgeHours = Number(config.get('PENDING_AUTO_CANCEL_HOURS') ?? 48);
    }
    onModuleInit() {
        if (this.maxAgeHours <= 0)
            return;
        const run = () => this.cancelStale().catch((e) => this.log.error(e));
        this.timer = setInterval(run, HOUR);
        this.timer.unref();
    }
    onModuleDestroy() { if (this.timer)
        clearInterval(this.timer); }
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
                if (!o)
                    return;
                const { count } = await tx.order.updateMany({ where: { id, status: 'Pending_Contact' }, data: { status: 'Cancelled' } });
                if (count === 0)
                    return;
                if (o.orderSource === 'catalog_cart') {
                    for (const i of o.items) {
                        await tx.product.update({ where: { id: i.productId }, data: { availableQuantity: { increment: 1 } } });
                    }
                }
                cancelled++;
            });
        }
        if (cancelled)
            this.log.log(`أُلغي تلقائياً ${cancelled} طلب معلّق`);
        return cancelled;
    }
};
StaleOrdersService = StaleOrdersService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService, ConfigService])
], StaleOrdersService);
export { StaleOrdersService };
//# sourceMappingURL=stale-orders.service.js.map