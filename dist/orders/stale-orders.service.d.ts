import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
export declare class StaleOrdersService implements OnModuleInit, OnModuleDestroy {
    private readonly prisma;
    private readonly log;
    private timer?;
    private readonly maxAgeHours;
    constructor(prisma: PrismaService, config: ConfigService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    cancelStale(): Promise<number>;
}
