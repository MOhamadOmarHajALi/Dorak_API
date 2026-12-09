import { PrismaService } from '../prisma/prisma.service.js';
import { QuoteDto } from './dto/create-order.dto.js';
export declare class CartService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    quote(dto: QuoteDto): Promise<{
        items: {
            productId: string;
            slug: string;
            title: string;
            productType: import("../generated/prisma/enums.js").ProductType;
            type: import("../generated/prisma/enums.js").OrderType;
            unitPrice: number;
            rentalWeeks: number;
            lineTotal: any;
            cover: string | number | boolean | import("@prisma/client/runtime/client").JsonObject | import("@prisma/client/runtime/client").JsonArray | null;
        }[];
        issues: import("./cart.rules.js").CartIssue[];
        rentSubtotal: number;
        buySubtotal: number;
        subtotal: number;
        deliveryFee: 200 | 150 | null;
        grandTotal: number | null;
        canCheckout: boolean;
    }>;
}
