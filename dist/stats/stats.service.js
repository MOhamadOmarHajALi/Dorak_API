var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { startOfTodayInSyria } from '../common/utils/syria-time.js';
let StatsService = class StatsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async overview() {
        const customers = { role: 'customer', deletedAt: null };
        const [totalUsers, governorates, byType, rentedNow, purchased, newOrders, newToday, newEventRequests] = await Promise.all([
            this.prisma.user.count({ where: customers }),
            this.prisma.user.groupBy({ by: ['governorate'], where: customers, _count: { _all: true } }),
            this.prisma.product.groupBy({ by: ['productType'], where: { isActive: true }, _count: { _all: true } }),
            this.prisma.orderItem.count({ where: { order: { orderType: 'rent', status: 'Rental_Active' } } }),
            this.prisma.orderItem.count({ where: { order: { status: 'Purchased_Completed' } } }),
            this.prisma.order.count({ where: { status: 'Pending_Contact' } }),
            this.prisma.order.count({ where: { createdAt: { gte: startOfTodayInSyria() } } }),
            this.prisma.eventRequest.count({ where: { status: 'new' } }),
        ]);
        const packages = byType.find((t) => t.productType === 'package')?._count._all ?? 0;
        const strategy = byType.find((t) => t.productType === 'strategy_game')?._count._all ?? 0;
        return {
            newOrders,
            newOrdersToday: newToday,
            totalUsers,
            usersGovernoratesCount: governorates.length,
            totalProducts: packages + strategy,
            packagesCount: packages,
            strategyCount: strategy,
            rentedNow,
            purchasedItems: purchased,
            newEventRequests
        };
    }
};
StatsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], StatsService);
export { StatsService };
//# sourceMappingURL=stats.service.js.map