import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { PaymentsService } from './payments.service.js';
import type { NexiWebhook } from './payments.types.js';
export declare class PaymentsController {
    private readonly payments;
    constructor(payments: PaymentsService);
    checkout(u: jwtAuthGuard.AuthUser, orderId: string): Promise<{
        checkoutUrl: string;
    }>;
    webhook(auth: string | undefined, body: NexiWebhook): Promise<{
        ok: boolean;
    }>;
}
export declare class AdminPaymentsController {
    private readonly payments;
    constructor(payments: PaymentsService);
    collected(u: jwtAuthGuard.AuthUser, id: string): Promise<{
        ok: boolean;
    }>;
}
