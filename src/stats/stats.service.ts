import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { startOfTodayInSyria } from '../common/utils/syria-time.js';
// سوريا على UTC+3 ثابتاً (بدون توقيت صيفي). عدّله إن تغيّر




@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) { }

  async overview() {
    const customers = { role: 'customer' as const, deletedAt: null };
    const [totalUsers, governorates, byType, rentedNow, purchased, newOrders, newToday,newEventRequests] = await Promise.all([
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
      newOrders,                       // الطلبات الجديدة (بانتظار التواصل)
      newOrdersToday: newToday,        // «+N اليوم»: كل ما أُنشئ منذ منتصف الليل
      totalUsers,
      usersGovernoratesCount: governorates.length,
      totalProducts: packages + strategy,
      packagesCount: packages,
      strategyCount: strategy,
      rentedNow,                       // عناصر مستأجرة حالياً (إيجار نشط)
      purchasedItems: purchased,
      newEventRequests       // عناصر مشتراة (مباشر وبعد التجربة)
    };
  }
}