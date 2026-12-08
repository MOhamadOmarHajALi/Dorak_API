export const Role = {
    customer: 'customer',
    admin: 'admin'
};
export const Governorate = {
    Aleppo: 'Aleppo',
    Damascus: 'Damascus',
    Latakia: 'Latakia',
    Homs: 'Homs'
};
export const ProductType = {
    package: 'package',
    strategy_game: 'strategy_game'
};
export const OrderType = {
    rent: 'rent',
    buy: 'buy'
};
export const OrderSource = {
    catalog_cart: 'catalog_cart',
    post_rental_buy: 'post_rental_buy'
};
export const OrderStatus = {
    Pending_Contact: 'Pending_Contact',
    Confirmed: 'Confirmed',
    Out_for_Delivery: 'Out_for_Delivery',
    Rental_Active: 'Rental_Active',
    Returned_Completed: 'Returned_Completed',
    Purchased_Completed: 'Purchased_Completed',
    Cancelled: 'Cancelled',
    Awaiting_Payment: 'Awaiting_Payment'
};
export const RequestType = {
    event: 'event',
    b2b: 'b2b'
};
export const EventStatus = {
    new: 'new',
    contacted: 'contacted',
    confirmed: 'confirmed',
    done: 'done',
    cancelled: 'cancelled'
};
export const NotificationType = {
    ORDER_CREATED: 'ORDER_CREATED',
    ORDER_STATUS_CHANGED: 'ORDER_STATUS_CHANGED',
    PAYMENT_SUCCEEDED: 'PAYMENT_SUCCEEDED',
    PAYMENT_FAILED: 'PAYMENT_FAILED',
    PAYMENT_EXPIRED: 'PAYMENT_EXPIRED'
};
export const PaymentMethod = {
    COD: 'COD',
    NEXI: 'NEXI'
};
export const PaymentStatus = {
    pending: 'pending',
    paid: 'paid',
    failed: 'failed'
};
//# sourceMappingURL=enums.js.map