export interface NexiWebhook {
    id: string;
    event: string;
    data: {
        paymentId: string;
    };
}
export interface NexiPayment {
    payment: {
        orderDetails?: {
            reference?: string;
            amount?: number;
        };
        summary?: {
            reservedAmount?: number;
            chargedAmount?: number;
        };
    };
}
