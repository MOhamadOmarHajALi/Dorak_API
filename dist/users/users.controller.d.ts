import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { ListUsersQuery } from './dto/users.dto.js';
import { UsersService } from './users.service.js';
export declare class AdminUsersController {
    private readonly users;
    constructor(users: UsersService);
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
    remove(id: string, actor: jwtAuthGuard.AuthUser): Promise<void>;
}
