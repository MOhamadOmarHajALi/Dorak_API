import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UploadedImage } from './uploaded-image.js';
export declare class UploadsService implements OnModuleInit, OnModuleDestroy {
    private readonly prisma;
    private timer?;
    constructor(prisma: PrismaService);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): void;
    saveImages(files: UploadedImage[] | undefined): Promise<{
        url: string;
        filename: string;
        size: number;
        mimetype: string;
    }[]>;
    assertExist(urls: (string | null | undefined)[]): Promise<void>;
    remove(urls: (string | null | undefined)[]): Promise<void>;
    cleanupOrphans(graceMs?: number): Promise<number>;
}
