import { Prisma } from '../generated/prisma/client.js';
import type { NotificationType } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationsGateway } from './notifications.getway.js';
import { ListNotificationsQuery } from './dto/list-notifications.dto.js';
export interface NotifyInput {
    type: NotificationType;
    title: string;
    body: string;
    data?: Prisma.InputJsonValue;
}
export declare class NotificationsService {
    private readonly prisma;
    private readonly gateway;
    private readonly log;
    constructor(prisma: PrismaService, gateway: NotificationsGateway);
    notifyUser(userId: string, input: NotifyInput): Promise<void>;
    notifyAdmins(input: NotifyInput): Promise<void>;
    list(userId: string, q: ListNotificationsQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        id: string;
        createdAt: Date;
        data: import("@prisma/client/runtime/client").JsonValue | null;
        userId: string;
        type: NotificationType;
        title: string;
        body: string;
        readAt: Date | null;
    }>>;
    unreadCount(userId: string): Promise<{
        count: number;
    }>;
    markRead(userId: string, id: string): Promise<{
        updated: number;
    }>;
    markAllRead(userId: string): Promise<{
        updated: number;
    }>;
    findOne(userId: string, id: string): Promise<{
        id: string;
        createdAt: Date;
        data: import("@prisma/client/runtime/client").JsonValue | null;
        userId: string;
        type: NotificationType;
        title: string;
        body: string;
        readAt: Date | null;
    }>;
}
