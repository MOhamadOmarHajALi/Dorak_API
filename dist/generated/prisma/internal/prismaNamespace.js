import * as runtime from "@prisma/client/runtime/client";
export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export const PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export const PrismaClientValidationError = runtime.PrismaClientValidationError;
export const sql = runtime.sqltag;
export const empty = runtime.empty;
export const join = runtime.join;
export const raw = runtime.raw;
export const Sql = runtime.Sql;
export const Decimal = runtime.Decimal;
export const getExtensionContext = runtime.Extensions.getExtensionContext;
export const prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    Session: 'Session',
    Category: 'Category',
    Product: 'Product',
    PackageGame: 'PackageGame',
    Order: 'Order',
    OrderItem: 'OrderItem',
    EventRequest: 'EventRequest',
    Notification: 'Notification',
    Payment: 'Payment',
    WebhookEvent: 'WebhookEvent'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    firstName: 'firstName',
    lastName: 'lastName',
    dateOfBirth: 'dateOfBirth',
    phone: 'phone',
    email: 'email',
    governorate: 'governorate',
    passwordHash: 'passwordHash',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt'
};
export const SessionScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    refreshHash: 'refreshHash',
    prevRefreshHash: 'prevRefreshHash',
    createdAt: 'createdAt',
    lastSeenAt: 'lastSeenAt',
    rotatedAt: 'rotatedAt',
    expiresAt: 'expiresAt',
    absoluteExpiresAt: 'absoluteExpiresAt',
    revokedAt: 'revokedAt',
    revokedReason: 'revokedReason',
    userAgent: 'userAgent',
    ip: 'ip'
};
export const CategoryScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    createdAt: 'createdAt'
};
export const ProductScalarFieldEnum = {
    id: 'id',
    categoryId: 'categoryId',
    productType: 'productType',
    name: 'name',
    slug: 'slug',
    description: 'description',
    ageMin: 'ageMin',
    playersMin: 'playersMin',
    playersMax: 'playersMax',
    playTime: 'playTime',
    rentalPrice: 'rentalPrice',
    purchasePrice: 'purchasePrice',
    rulesVideoUrl: 'rulesVideoUrl',
    guideText: 'guideText',
    componentsChecklist: 'componentsChecklist',
    images: 'images',
    totalQuantity: 'totalQuantity',
    availableQuantity: 'availableQuantity',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const PackageGameScalarFieldEnum = {
    id: 'id',
    productId: 'productId',
    slotOrder: 'slotOrder',
    name: 'name',
    description: 'description',
    imageUrl: 'imageUrl',
    rulesVideoUrl: 'rulesVideoUrl',
    guideText: 'guideText',
    componentsChecklist: 'componentsChecklist',
    singlePurchasePrice: 'singlePurchasePrice'
};
export const OrderScalarFieldEnum = {
    id: 'id',
    seq: 'seq',
    userId: 'userId',
    orderType: 'orderType',
    orderSource: 'orderSource',
    relatedOrderId: 'relatedOrderId',
    governorate: 'governorate',
    addressDetails: 'addressDetails',
    phone: 'phone',
    subtotal: 'subtotal',
    deliveryFee: 'deliveryFee',
    grandTotal: 'grandTotal',
    paymentMethod: 'paymentMethod',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const OrderItemScalarFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    productId: 'productId',
    packageGameId: 'packageGameId',
    snapshotTitle: 'snapshotTitle',
    unitPriceSnapshot: 'unitPriceSnapshot',
    rentalWeeks: 'rentalWeeks'
};
export const EventRequestScalarFieldEnum = {
    id: 'id',
    name: 'name',
    organization: 'organization',
    governorate: 'governorate',
    requestType: 'requestType',
    estimatedPeople: 'estimatedPeople',
    requestedDate: 'requestedDate',
    details: 'details',
    phone: 'phone',
    status: 'status',
    adminNotes: 'adminNotes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const NotificationScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    type: 'type',
    title: 'title',
    body: 'body',
    data: 'data',
    readAt: 'readAt',
    createdAt: 'createdAt'
};
export const PaymentScalarFieldEnum = {
    id: 'id',
    orderId: 'orderId',
    method: 'method',
    status: 'status',
    amount: 'amount',
    nexiPaymentId: 'nexiPaymentId',
    collectedById: 'collectedById',
    collectedAt: 'collectedAt',
    paidAt: 'paidAt',
    createdAt: 'createdAt'
};
export const WebhookEventScalarFieldEnum = {
    eventId: 'eventId',
    createdAt: 'createdAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const NullableJsonNullValueInput = {
    DbNull: DbNull,
    JsonNull: JsonNull
};
export const JsonNullValueInput = {
    JsonNull: JsonNull
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const JsonNullValueFilter = {
    DbNull: DbNull,
    JsonNull: JsonNull,
    AnyNull: AnyNull
};
export const defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map