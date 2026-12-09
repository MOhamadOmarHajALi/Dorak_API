export const MAX_CART_ITEMS = 6;
export const MAX_ACTIVE_ORDERS = 5;
const ORDER_NUMBER_BASE = 1000;
export const orderNumber = (seq) => `DRK-${ORDER_NUMBER_BASE + seq}`;
export function parseOrderNumber(text) {
    const m = text.trim().match(/^#?(?:DRK-)?(\d{4,9})$/i);
    const seq = m ? Number(m[1]) - ORDER_NUMBER_BASE : 0;
    return seq > 0 ? seq : null;
}
export const MAX_RENTAL_WEEKS = 4;
export const ACTIVE_STATUSES = [
    'Awaiting_Payment', 'Pending_Contact', 'Confirmed', 'Out_for_Delivery', 'Rental_Active',
];
const RENT_FLOW = ['Pending_Contact', 'Confirmed', 'Out_for_Delivery', 'Rental_Active', 'Returned_Completed'];
const BUY_FLOW = ['Pending_Contact', 'Confirmed', 'Out_for_Delivery', 'Purchased_Completed'];
const CANCELLABLE = ['Pending_Contact', 'Confirmed', 'Out_for_Delivery'];
export function allowedNext(o) {
    if (o.status === 'Awaiting_Payment')
        return ['Cancelled'];
    const flow = o.orderType === 'rent' ? RENT_FLOW : BUY_FLOW;
    const i = flow.indexOf(o.status);
    if (i === -1 || i === flow.length - 1)
        return [];
    return CANCELLABLE.includes(o.status) ? [flow[i + 1], 'Cancelled'] : [flow[i + 1]];
}
//# sourceMappingURL=orders.constants.js.map