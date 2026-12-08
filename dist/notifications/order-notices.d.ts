import type { OrderStatus } from '../generated/prisma/client.js';
export declare function orderStatusNotice(status: OrderStatus, orderNo: string): {
    title: string;
    body: string;
} | null;
