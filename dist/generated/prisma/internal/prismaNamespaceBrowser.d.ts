import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: "User";
    readonly Session: "Session";
    readonly Category: "Category";
    readonly Product: "Product";
    readonly PackageGame: "PackageGame";
    readonly Order: "Order";
    readonly OrderItem: "OrderItem";
    readonly EventRequest: "EventRequest";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly firstName: "firstName";
    readonly lastName: "lastName";
    readonly dateOfBirth: "dateOfBirth";
    readonly phone: "phone";
    readonly email: "email";
    readonly governorate: "governorate";
    readonly passwordHash: "passwordHash";
    readonly role: "role";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly deletedAt: "deletedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const SessionScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly refreshHash: "refreshHash";
    readonly prevRefreshHash: "prevRefreshHash";
    readonly createdAt: "createdAt";
    readonly lastSeenAt: "lastSeenAt";
    readonly rotatedAt: "rotatedAt";
    readonly expiresAt: "expiresAt";
    readonly absoluteExpiresAt: "absoluteExpiresAt";
    readonly revokedAt: "revokedAt";
    readonly revokedReason: "revokedReason";
    readonly userAgent: "userAgent";
    readonly ip: "ip";
};
export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum];
export declare const CategoryScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly createdAt: "createdAt";
};
export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum];
export declare const ProductScalarFieldEnum: {
    readonly id: "id";
    readonly categoryId: "categoryId";
    readonly productType: "productType";
    readonly name: "name";
    readonly slug: "slug";
    readonly description: "description";
    readonly ageMin: "ageMin";
    readonly playersMin: "playersMin";
    readonly playersMax: "playersMax";
    readonly playTime: "playTime";
    readonly rentalPrice: "rentalPrice";
    readonly purchasePrice: "purchasePrice";
    readonly rulesVideoUrl: "rulesVideoUrl";
    readonly guideText: "guideText";
    readonly componentsChecklist: "componentsChecklist";
    readonly images: "images";
    readonly totalQuantity: "totalQuantity";
    readonly availableQuantity: "availableQuantity";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum];
export declare const PackageGameScalarFieldEnum: {
    readonly id: "id";
    readonly productId: "productId";
    readonly slotOrder: "slotOrder";
    readonly name: "name";
    readonly description: "description";
    readonly imageUrl: "imageUrl";
    readonly rulesVideoUrl: "rulesVideoUrl";
    readonly guideText: "guideText";
    readonly componentsChecklist: "componentsChecklist";
    readonly singlePurchasePrice: "singlePurchasePrice";
};
export type PackageGameScalarFieldEnum = (typeof PackageGameScalarFieldEnum)[keyof typeof PackageGameScalarFieldEnum];
export declare const OrderScalarFieldEnum: {
    readonly id: "id";
    readonly seq: "seq";
    readonly userId: "userId";
    readonly orderType: "orderType";
    readonly orderSource: "orderSource";
    readonly relatedOrderId: "relatedOrderId";
    readonly governorate: "governorate";
    readonly addressDetails: "addressDetails";
    readonly phone: "phone";
    readonly subtotal: "subtotal";
    readonly deliveryFee: "deliveryFee";
    readonly grandTotal: "grandTotal";
    readonly paymentMethod: "paymentMethod";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum];
export declare const OrderItemScalarFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly productId: "productId";
    readonly packageGameId: "packageGameId";
    readonly snapshotTitle: "snapshotTitle";
    readonly unitPriceSnapshot: "unitPriceSnapshot";
};
export type OrderItemScalarFieldEnum = (typeof OrderItemScalarFieldEnum)[keyof typeof OrderItemScalarFieldEnum];
export declare const EventRequestScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly organization: "organization";
    readonly governorate: "governorate";
    readonly requestType: "requestType";
    readonly estimatedPeople: "estimatedPeople";
    readonly requestedDate: "requestedDate";
    readonly details: "details";
    readonly phone: "phone";
    readonly status: "status";
    readonly adminNotes: "adminNotes";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EventRequestScalarFieldEnum = (typeof EventRequestScalarFieldEnum)[keyof typeof EventRequestScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const JsonNullValueInput: {
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
