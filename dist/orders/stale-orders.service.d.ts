import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
export declare class StaleOrdersService implements OnModuleInit, OnModuleDestroy {
    private readonly prisma;
    private readonly notifications;
    [x: string]: any;
    private readonly log;
    private timer?;
    private unpaidTimer?;
    private readonly unpaidMinutes;
    private readonly maxAgeHours;
    constructor(prisma: PrismaService, notifications: NotificationsService, config: ConfigService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    cancelUnpaid(): Promise<void>;
}
