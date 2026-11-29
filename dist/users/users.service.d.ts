import { SessionService } from '../auth/session.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ListUsersQuery } from './dto/users.dto.js';
export declare class UsersService {
    private readonly prisma;
    private readonly sessions;
    constructor(prisma: PrismaService, sessions: SessionService);
    list(q: ListUsersQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        id: string;
        name: string;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        phone: string;
        email: string;
        createdAt: Date;
        rentedCount: number;
        purchasedCount: number;
    }>>;
    private counters;
    history(id: string): Promise<{
        user: {
            id: string;
            name: string;
            governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
            phone: string;
        };
        rentedCount: number;
        purchasedCount: number;
        rows: {
            id: string;
            orderNumber: string;
            title: string;
            kind: string;
            price: number;
            status: import("../generated/prisma/enums.js").OrderStatus;
            createdAt: Date;
        }[];
    }>;
    remove(id: string, actorId: string): Promise<void>;
}
