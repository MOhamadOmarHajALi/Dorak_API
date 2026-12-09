import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { ListNotificationsQuery } from './dto/list-notifications.dto.js';
import { NotificationsService } from './notifications.service.js';
export declare class NotificationsController {
    private readonly notifications;
    constructor(notifications: NotificationsService);
    list(u: jwtAuthGuard.AuthUser, q: ListNotificationsQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        id: string;
        createdAt: Date;
        userId: string;
        type: import("../generated/prisma/enums.js").NotificationType;
        title: string;
        body: string;
        data: import("@prisma/client/runtime/client").JsonValue | null;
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
}
