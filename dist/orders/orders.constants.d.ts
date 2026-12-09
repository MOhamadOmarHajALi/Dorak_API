import type { OrderStatus, OrderType } from '../generated/prisma/client.js';
export declare const MAX_CART_ITEMS = 6;
export declare const MAX_ACTIVE_ORDERS = 5;
export declare const orderNumber: (seq: number) => string;
export declare function parseOrderNumber(text: string): number | null;
export declare const MAX_RENTAL_WEEKS = 4;
export declare const ACTIVE_STATUSES: OrderStatus[];
export declare function allowedNext(o: {
    orderType: OrderType;
    status: OrderStatus;
}): OrderStatus[];
