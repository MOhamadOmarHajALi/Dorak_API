import { PrismaService } from '../prisma/prisma.service.js';
export declare class StatsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    overview(): Promise<{
        newOrders: number;
        newOrdersToday: number;
        totalUsers: number;
        usersGovernoratesCount: number;
        totalProducts: number;
        packagesCount: number;
        strategyCount: number;
        rentedNow: number;
        purchasedItems: number;
        newEventRequests: number;
    }>;
}
