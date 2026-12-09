import type { OrderStatus, Prisma } from '../generated/prisma/client.js';
export declare const TRIAL_PURCHASE_STATUSES: OrderStatus[];
export declare const POST_RENTAL_DELIVERY_FEE = 0;
export declare const ORDER_INCLUDE: {
    items: {
        orderBy: {
            snapshotTitle: "asc";
        };
        select: {
            id: true;
            productId: true;
            packageGameId: true;
            snapshotTitle: true;
            unitPriceSnapshot: true;
            rentalWeeks: true;
            product: {
                select: {
                    slug: true;
                    productType: true;
                    images: true;
                };
            };
        };
    };
    payment: {
        select: {
            status: true;
        };
    };
};
export declare const ADMIN_INCLUDE: {
    user: {
        select: {
            id: true;
            firstName: true;
            lastName: true;
            phone: true;
        };
    };
    relatedOrder: {
        select: {
            seq: true;
        };
    };
    items: {
        orderBy: {
            snapshotTitle: "asc";
        };
        select: {
            id: true;
            productId: true;
            packageGameId: true;
            snapshotTitle: true;
            unitPriceSnapshot: true;
            rentalWeeks: true;
            product: {
                select: {
                    slug: true;
                    productType: true;
                    images: true;
                };
            };
        };
    };
    payment: {
        select: {
            status: true;
        };
    };
};
type OrderRow = Prisma.OrderGetPayload<{
    include: typeof ORDER_INCLUDE;
}>;
type AdminRow = Prisma.OrderGetPayload<{
    include: typeof ADMIN_INCLUDE;
}>;
export declare const kindOf: (order: {
    orderType: string;
    orderSource: string;
}) => string;
export declare function toOrderView(order: OrderRow): {
    id: string;
    orderNumber: string;
    kind: string;
    orderType: import("../generated/prisma/enums.js").OrderType;
    orderSource: import("../generated/prisma/enums.js").OrderSource;
    status: OrderStatus;
    governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
    addressDetails: string;
    phone: string;
    subtotal: number;
    deliveryFee: number;
    grandTotal: number;
    paymentMethod: import("../generated/prisma/enums.js").PaymentMethod;
    paymentStatus: import("../generated/prisma/enums.js").PaymentStatus | null;
    relatedOrderId: string | null;
    createdAt: Date;
    canBuyAfterTrial: boolean;
    items: {
        id: string;
        productId: string;
        packageGameId: string | null;
        slug: string;
        productType: import("../generated/prisma/enums.js").ProductType;
        title: string;
        type: import("../generated/prisma/enums.js").OrderType;
        unitPrice: number;
        rentalWeeks: number;
        lineTotal: number;
        cover: string | null;
    }[];
};
export declare function toAdminView(order: AdminRow): {
    customer: {
        id: string;
        name: string;
        phone: string;
    };
    relatedOrderNumber: string | null;
    allowedNext: OrderStatus[];
    id: string;
    orderNumber: string;
    kind: string;
    orderType: import("../generated/prisma/enums.js").OrderType;
    orderSource: import("../generated/prisma/enums.js").OrderSource;
    status: OrderStatus;
    governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
    addressDetails: string;
    phone: string;
    subtotal: number;
    deliveryFee: number;
    grandTotal: number;
    paymentMethod: import("../generated/prisma/enums.js").PaymentMethod;
    paymentStatus: import("../generated/prisma/enums.js").PaymentStatus | null;
    relatedOrderId: string | null;
    createdAt: Date;
    canBuyAfterTrial: boolean;
    items: {
        id: string;
        productId: string;
        packageGameId: string | null;
        slug: string;
        productType: import("../generated/prisma/enums.js").ProductType;
        title: string;
        type: import("../generated/prisma/enums.js").OrderType;
        unitPrice: number;
        rentalWeeks: number;
        lineTotal: number;
        cover: string | null;
    }[];
};
export {};
