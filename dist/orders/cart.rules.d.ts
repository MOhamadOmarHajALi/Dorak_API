import { Prisma } from '../generated/prisma/client.js';
import type { OrderType, Product } from '../generated/prisma/client.js';
export interface CartLine {
    lineTotal: any;
    weeks: number;
    product: Product;
    type: OrderType;
    unitPrice: Prisma.Decimal;
}
export interface CartIssue {
    productId: string;
    code: 'not_found' | 'inactive' | 'package_buy_not_allowed' | 'duplicate_product' | 'out_of_stock';
}
export declare function evaluateCart(items: {
    productId: string;
    type: OrderType;
    rentalWeeks?: number;
}[], products: Product[]): {
    lines: CartLine[];
    issues: CartIssue[];
};
