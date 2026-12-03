import { GOVERNORATES } from '../common/config/governorates.js';
import { allowedNext, orderNumber } from './orders.constants.js';
export const TRIAL_PURCHASE_STATUSES = ['Rental_Active', 'Returned_Completed'];
export const POST_RENTAL_DELIVERY_FEE = 0;
export const ORDER_INCLUDE = {
    items: {
        orderBy: { snapshotTitle: 'asc' },
        select: {
            id: true, productId: true, packageGameId: true, snapshotTitle: true, unitPriceSnapshot: true,
            product: { select: { slug: true, productType: true, images: true } },
        },
    },
};
export const ADMIN_INCLUDE = {
    ...ORDER_INCLUDE,
    user: { select: { id: true, firstName: true, lastName: true, phone: true } },
    relatedOrder: { select: { seq: true } },
};
const n = (d) => d.toNumber();
const cover = (images) => (Array.isArray(images) && typeof images[0] === 'string' ? images[0] : null);
export const kindOf = (o) => o.orderSource === 'post_rental_buy' ? 'buy_after_trial' : o.orderType;
export function toOrderView(o) {
    return {
        id: o.id,
        orderNumber: orderNumber(o.seq),
        kind: kindOf(o),
        orderType: o.orderType,
        orderSource: o.orderSource,
        status: o.status,
        governorate: GOVERNORATES[o.governorate].nameAr,
        addressDetails: o.addressDetails,
        phone: o.phone,
        subtotal: n(o.subtotal),
        deliveryFee: n(o.deliveryFee),
        grandTotal: n(o.grandTotal),
        paymentMethod: o.paymentMethod,
        relatedOrderId: o.relatedOrderId,
        createdAt: o.createdAt,
        canBuyAfterTrial: o.orderType === 'rent' &&
            TRIAL_PURCHASE_STATUSES.includes(o.status) &&
            o.items.some((i) => i.product.productType === 'package'),
        items: o.items.map((i) => ({
            id: i.id, productId: i.productId, packageGameId: i.packageGameId, slug: i.product.slug,
            productType: i.product.productType, title: i.snapshotTitle, type: o.orderType,
            unitPrice: n(i.unitPriceSnapshot), cover: cover(i.product.images),
        })),
    };
}
export function toAdminView(o) {
    return {
        ...toOrderView(o),
        customer: { id: o.user.id, name: `${o.user.firstName} ${o.user.lastName}`, phone: o.user.phone },
        relatedOrderNumber: o.relatedOrder ? orderNumber(o.relatedOrder.seq) : null,
        allowedNext: allowedNext(o),
    };
}
//# sourceMappingURL=orders.mapper.js.map