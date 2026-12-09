import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { ListNotificationsQuery } from './dto/list-notifications.dto.js';
import { NotificationsService } from './notifications.service.js';
export declare class NotificationsController {
    private readonly notifications;
    constructor(notifications: NotificationsService);
    list(u: jwtAuthGuard.AuthUser, q: ListNotificationsQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        id: string;
        createdAt: Date;
        data: import("@prisma/client/runtime/client").JsonValue | null;
        userId: string;
        type: import("../generated/prisma/enums.js").NotificationType;
        title: string;
        body: string;
        readAt: Date | null;
    }>>;
    unreadCount(u: jwtAuthGuard.AuthUser): Promise<{
        count: number;
    }>;
    readAll(u: jwtAuthGuard.AuthUser): Promise<{
        updated: number;
    }>;
    read(u: jwtAuthGuard.AuthUser, id: string): Promise<{
        updated: number;
    }>;
    findOne(u: jwtAuthGuard.AuthUser, id: string): Promise<{
        id: string;
        createdAt: Date;
        data: import("@prisma/client/runtime/client").JsonValue | null;
        userId: string;
        type: import("../generated/prisma/enums.js").NotificationType;
        title: string;
        body: string;
        readAt: Date | null;
    }>;
}
