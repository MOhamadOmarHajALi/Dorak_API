import { StatsService } from './stats.service.js';
export declare class StatsController {
    private readonly stats;
    constructor(stats: StatsService);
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
