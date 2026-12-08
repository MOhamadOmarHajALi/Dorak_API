export declare const Role: {
    readonly customer: "customer";
    readonly admin: "admin";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const Governorate: {
    readonly Aleppo: "Aleppo";
    readonly Damascus: "Damascus";
    readonly Latakia: "Latakia";
    readonly Homs: "Homs";
};
export type Governorate = (typeof Governorate)[keyof typeof Governorate];
export declare const ProductType: {
    readonly package: "package";
    readonly strategy_game: "strategy_game";
};
export type ProductType = (typeof ProductType)[keyof typeof ProductType];
export declare const OrderType: {
    readonly rent: "rent";
    readonly buy: "buy";
};
export type OrderType = (typeof OrderType)[keyof typeof OrderType];
export declare const OrderSource: {
    readonly catalog_cart: "catalog_cart";
    readonly post_rental_buy: "post_rental_buy";
};
export type OrderSource = (typeof OrderSource)[keyof typeof OrderSource];
export declare const OrderStatus: {
    readonly Pending_Contact: "Pending_Contact";
    readonly Confirmed: "Confirmed";
    readonly Out_for_Delivery: "Out_for_Delivery";
    readonly Rental_Active: "Rental_Active";
    readonly Returned_Completed: "Returned_Completed";
    readonly Purchased_Completed: "Purchased_Completed";
    readonly Cancelled: "Cancelled";
    readonly Awaiting_Payment: "Awaiting_Payment";
};
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
export declare const RequestType: {
    readonly event: "event";
    readonly b2b: "b2b";
};
export type RequestType = (typeof RequestType)[keyof typeof RequestType];
export declare const EventStatus: {
    readonly new: "new";
    readonly contacted: "contacted";
    readonly confirmed: "confirmed";
    readonly done: "done";
    readonly cancelled: "cancelled";
};
export type EventStatus = (typeof EventStatus)[keyof typeof EventStatus];
export declare const NotificationType: {
    readonly ORDER_CREATED: "ORDER_CREATED";
    readonly ORDER_STATUS_CHANGED: "ORDER_STATUS_CHANGED";
    readonly PAYMENT_SUCCEEDED: "PAYMENT_SUCCEEDED";
    readonly PAYMENT_FAILED: "PAYMENT_FAILED";
    readonly PAYMENT_EXPIRED: "PAYMENT_EXPIRED";
};
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
export declare const PaymentMethod: {
    readonly COD: "COD";
    readonly NEXI: "NEXI";
};
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];
export declare const PaymentStatus: {
    readonly pending: "pending";
    readonly paid: "paid";
    readonly failed: "failed";
};
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
