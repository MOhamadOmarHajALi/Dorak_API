import { OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
export declare class AdminBootstrapService implements OnApplicationBootstrap {
    private readonly prisma;
    private readonly config;
    private readonly log;
    constructor(prisma: PrismaService, config: ConfigService);
    onApplicationBootstrap(): Promise<void>;
}
