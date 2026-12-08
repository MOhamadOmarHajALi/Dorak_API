export function orderStatusNotice(status, orderNo) {
    switch (status) {
        case 'Confirmed':
            return { title: 'تم تأكيد طلبك', body: `تم تأكيد طلبك ${orderNo}` };
        case 'Out_for_Delivery':
            return { title: 'طلبك في الطريق', body: `طلبك ${orderNo} خرج للتوصيل` };
        case 'Rental_Active':
            return { title: 'تم التسليم', body: `تم تسليم طلب الإيجار ${orderNo}، نتمنى لكم وقتاً ممتعاً` };
        case 'Purchased_Completed':
            return { title: 'اكتمل الشراء', body: `تم تسليم طلبك ${orderNo} وإتمام الشراء` };
        case 'Returned_Completed':
            return { title: 'تم استلام الإرجاع', body: `تم استلام الألعاب من الطلب ${orderNo}، شكراً لك` };
        case 'Cancelled':
            return { title: 'تم إلغاء طلبك', body: `تم إلغاء الطلب ${orderNo}` };
        default:
            return null;
    }
}
//# sourceMappingURL=order-notices.js.map