import { GOVERNORATES } from '../common/config/governorates.js';
import { allowedNext, orderNumber } from './orders.constants.js';
export const TRIAL_PURCHASE_STATUSES = [
    'Rental_Active',
    'Returned_Completed',
];
export const POST_RENTAL_DELIVERY_FEE = 0;
export const ORDER_INCLUDE = {
    items: {
        orderBy: {
            snapshotTitle: 'asc',
        },
        select: {
            id: true,
            productId: true,
            packageGameId: true,
            snapshotTitle: true,
            unitPriceSnapshot: true,
            rentalWeeks: true,
            product: {
                select: {
                    slug: true,
                    productType: true,
                    images: true,
                },
            },
        },
    },
    payment: {
        select: { status: true },
    },
};
export const ADMIN_INCLUDE = {
    ...ORDER_INCLUDE,
    user: {
        select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
        },
    },
    relatedOrder: {
        select: {
            seq: true,
        },
    },
};
const n = (value) => value.toNumber();
const cover = (images) => {
    if (!Array.isArray(images))
        return null;
    if (typeof images[0] !== 'string')
        return null;
    return images[0];
};
export const kindOf = (order) => {
    if (order.orderSource === 'post_rental_buy') {
        return 'buy_after_trial';
    }
    return order.orderType;
};
export function toOrderView(order) {
    const canBuyAfterTrial = order.orderType === 'rent' &&
        TRIAL_PURCHASE_STATUSES.includes(order.status) &&
        order.items.some((item) => item.product.productType === 'package');
    return {
        id: order.id,
        orderNumber: orderNumber(order.seq),
        kind: kindOf(order),
        orderType: order.orderType,
        orderSource: order.orderSource,
        status: order.status,
        governorate: GOVERNORATES[order.governorate].nameAr,
        addressDetails: order.addressDetails,
        phone: order.phone,
        subtotal: n(order.subtotal),
        deliveryFee: n(order.deliveryFee),
        grandTotal: n(order.grandTotal),
        paymentMethod: order.paymentMethod,
        paymentStatus: order.payment?.status ?? null,
        relatedOrderId: order.relatedOrderId,
        createdAt: order.createdAt,
        canBuyAfterTrial,
        items: order.items.map((item) => ({
            id: item.id,
            productId: item.productId,
            packageGameId: item.packageGameId,
            slug: item.product.slug,
            productType: item.product.productType,
            title: item.snapshotTitle,
            type: order.orderType,
            unitPrice: n(item.unitPriceSnapshot),
            rentalWeeks: item.rentalWeeks,
            lineTotal: Math.round(n(item.unitPriceSnapshot) * item.rentalWeeks * 100) / 100,
            cover: cover(item.product.images),
        })),
    };
}
export function toAdminView(order) {
    return {
        ...toOrderView(order),
        customer: {
            id: order.user.id,
            name: `${order.user.firstName} ${order.user.lastName}`,
            phone: order.user.phone,
        },
        relatedOrderNumber: order.relatedOrder
            ? orderNumber(order.relatedOrder.seq)
            : null,
        allowedNext: allowedNext(order),
    };
}
//# sourceMappingURL=orders.mapper.js.map