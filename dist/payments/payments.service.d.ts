import { ConfigService } from '@nestjs/config';
import { NotificationsService } from '../notifications/notifications.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NexiClient } from './nexi.client.js';
import type { NexiWebhook } from './payments.types.js';
export declare class PaymentsService {
    private readonly prisma;
    private readonly nexi;
    private readonly config;
    private readonly notifications;
    private readonly log;
    constructor(prisma: PrismaService, nexi: NexiClient, config: ConfigService, notifications: NotificationsService);
    checkout(userId: string, orderId: string): Promise<{
        checkoutUrl: string;
    }>;
    handleWebhook(authHeader: string | undefined, body: NexiWebhook): Promise<{
        ok: boolean;
    }>;
    private markPaid;
    markCodCollected(orderId: string, adminId: string): Promise<{
        ok: boolean;
    }>;
}
