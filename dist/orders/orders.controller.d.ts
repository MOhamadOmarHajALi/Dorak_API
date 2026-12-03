import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { CartService } from './cart.service.js';
import { CreateOrderDto, ListAdminOrdersQuery, ListMyOrdersQuery, PostRentalPurchaseDto, QuoteDto, UpdateOrderStatusDto } from './dto/create-order.dto.js';
import { OrdersService } from './orders.service.js';
export declare class GovernoratesController {
    list(): {
        key: string;
        nameAr: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        deliveryFee: 15000 | 20000;
        isActive: boolean;
    }[];
}
export declare class CartController {
    private readonly cart;
    constructor(cart: CartService);
    quote(dto: QuoteDto): Promise<{
        items: {
            productId: string;
            slug: string;
            title: string;
            productType: import("../generated/prisma/enums.js").ProductType;
            type: import("../generated/prisma/enums.js").OrderType;
            unitPrice: number;
            cover: string | number | boolean | import("@prisma/client/runtime/client").JsonObject | import("@prisma/client/runtime/client").JsonArray | null;
        }[];
        issues: import("./cart.rules.js").CartIssue[];
        rentSubtotal: number;
        buySubtotal: number;
        subtotal: number;
        deliveryFee: 15000 | 20000 | null;
        grandTotal: number | null;
        canCheckout: boolean;
    }>;
}
export declare class OrdersController {
    private readonly orders;
    constructor(orders: OrdersService);
    create(u: jwtAuthGuard.AuthUser, dto: CreateOrderDto): Promise<{
        orders: {
            id: string;
            orderNumber: string;
            kind: string;
            orderType: import("../generated/prisma/enums.js").OrderType;
            orderSource: import("../generated/prisma/enums.js").OrderSource;
            status: import("../generated/prisma/enums.js").OrderStatus;
            governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
            addressDetails: string;
            phone: string;
            subtotal: number;
            deliveryFee: number;
            grandTotal: number;
            paymentMethod: "COD";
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
                cover: string | null;
            }[];
        }[];
    }>;
    mine(u: jwtAuthGuard.AuthUser, q: ListMyOrdersQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        id: string;
        orderNumber: string;
        kind: string;
        orderType: import("../generated/prisma/enums.js").OrderType;
        orderSource: import("../generated/prisma/enums.js").OrderSource;
        status: import("../generated/prisma/enums.js").OrderStatus;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        addressDetails: string;
        phone: string;
        subtotal: number;
        deliveryFee: number;
        grandTotal: number;
        paymentMethod: "COD";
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
            cover: string | null;
        }[];
    }>>;
    one(u: jwtAuthGuard.AuthUser, id: string): Promise<{
        id: string;
        orderNumber: string;
        kind: string;
        orderType: import("../generated/prisma/enums.js").OrderType;
        orderSource: import("../generated/prisma/enums.js").OrderSource;
        status: import("../generated/prisma/enums.js").OrderStatus;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        addressDetails: string;
        phone: string;
        subtotal: number;
        deliveryFee: number;
        grandTotal: number;
        paymentMethod: "COD";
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
            cover: string | null;
        }[];
    }>;
<<<<<<< HEAD
    purchaseOptions(u: jwtAuthGuard.AuthUser, id: string): Promise<{
        eligible: boolean;
        reason: "not_a_package_rental" | "not_received_yet";
        message: string;
        options: never[];
        orderNumber?: undefined;
    } | {
        eligible: boolean;
        orderNumber: string;
        options: ({
            scope: "game";
            packageGameId: string;
            slot: number;
            name: string;
            price: number;
            requested: boolean;
            disabled: boolean;
        } | {
            scope: "package";
            packageGameId: null;
            slot: null;
            name: string;
            price: number;
            requested: boolean;
            disabled: boolean;
        })[];
        reason?: undefined;
        message?: undefined;
    }>;
    postRentalPurchase(u: jwtAuthGuard.AuthUser, id: string, dto: PostRentalPurchaseDto): Promise<{
        id: string;
        orderNumber: string;
        kind: string;
        orderType: import("../generated/prisma/enums.js").OrderType;
        orderSource: import("../generated/prisma/enums.js").OrderSource;
        status: import("../generated/prisma/enums.js").OrderStatus;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        addressDetails: string;
        phone: string;
        subtotal: number;
        deliveryFee: number;
        grandTotal: number;
        paymentMethod: "COD";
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
            cover: string | null;
        }[];
    }>;
=======
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
}
export declare class AdminOrdersController {
    private readonly orders;
    constructor(orders: OrdersService);
    list(q: ListAdminOrdersQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        customer: {
            id: string;
            name: string;
            phone: string;
        };
        relatedOrderNumber: string | null;
        allowedNext: import("../generated/prisma/enums.js").OrderStatus[];
        id: string;
        orderNumber: string;
        kind: string;
        orderType: import("../generated/prisma/enums.js").OrderType;
        orderSource: import("../generated/prisma/enums.js").OrderSource;
        status: import("../generated/prisma/enums.js").OrderStatus;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        addressDetails: string;
        phone: string;
        subtotal: number;
        deliveryFee: number;
        grandTotal: number;
        paymentMethod: "COD";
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
            cover: string | null;
        }[];
    }>>;
    one(id: string): Promise<{
        customer: {
            id: string;
            name: string;
            phone: string;
        };
        relatedOrderNumber: string | null;
        allowedNext: import("../generated/prisma/enums.js").OrderStatus[];
        id: string;
        orderNumber: string;
        kind: string;
        orderType: import("../generated/prisma/enums.js").OrderType;
        orderSource: import("../generated/prisma/enums.js").OrderSource;
        status: import("../generated/prisma/enums.js").OrderStatus;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        addressDetails: string;
        phone: string;
        subtotal: number;
        deliveryFee: number;
        grandTotal: number;
        paymentMethod: "COD";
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
            cover: string | null;
        }[];
    }>;
    status(id: string, dto: UpdateOrderStatusDto): Promise<{
        customer: {
            id: string;
            name: string;
            phone: string;
        };
        relatedOrderNumber: string | null;
        allowedNext: import("../generated/prisma/enums.js").OrderStatus[];
        id: string;
        orderNumber: string;
        kind: string;
        orderType: import("../generated/prisma/enums.js").OrderType;
        orderSource: import("../generated/prisma/enums.js").OrderSource;
        status: import("../generated/prisma/enums.js").OrderStatus;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        addressDetails: string;
        phone: string;
        subtotal: number;
        deliveryFee: number;
        grandTotal: number;
        paymentMethod: "COD";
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
            cover: string | null;
        }[];
    }>;
<<<<<<< HEAD
=======
    purchaseOptions(u: jwtAuthGuard.AuthUser, id: string): Promise<{
        eligible: boolean;
        reason: "not_a_package_rental" | "not_received_yet";
        message: string;
        options: never[];
        orderNumber?: undefined;
    } | {
        eligible: boolean;
        orderNumber: string;
        options: ({
            scope: "game";
            packageGameId: string;
            slot: number;
            name: string;
            price: number;
            requested: boolean;
            disabled: boolean;
        } | {
            scope: "package";
            packageGameId: null;
            slot: null;
            name: string;
            price: number;
            requested: boolean;
            disabled: boolean;
        })[];
        reason?: undefined;
        message?: undefined;
    }>;
    postRentalPurchase(u: jwtAuthGuard.AuthUser, id: string, dto: PostRentalPurchaseDto): Promise<{
        id: string;
        orderNumber: string;
        kind: string;
        orderType: import("../generated/prisma/enums.js").OrderType;
        orderSource: import("../generated/prisma/enums.js").OrderSource;
        status: import("../generated/prisma/enums.js").OrderStatus;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        addressDetails: string;
        phone: string;
        subtotal: number;
        deliveryFee: number;
        grandTotal: number;
        paymentMethod: "COD";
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
            cover: string | null;
        }[];
    }>;
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
}
