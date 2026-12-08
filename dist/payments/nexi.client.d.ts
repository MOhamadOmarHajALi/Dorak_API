import { ConfigService } from '@nestjs/config';
import type { NexiPayment } from './payments.types.js';
export declare class NexiClient {
    private readonly config;
    private readonly log;
    constructor(config: ConfigService);
    private call;
    createPayment(body: unknown): Promise<{
        paymentId: string;
        hostedPaymentPageUrl: string;
    }>;
    getPayment(id: string): Promise<NexiPayment>;
}
