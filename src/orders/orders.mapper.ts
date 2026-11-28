import { GOVERNORATES } from '../common/config/governorates.js';
import type { Prisma } from '../generated/prisma/client.js';
import { allowedNext, orderNumber } from './orders.constants.js';

export const ORDER_INCLUDE = {
  items: {
    orderBy: { snapshotTitle: 'asc' },
    select: {
      id: true, productId: true, packageGameId: true, snapshotTitle: true, unitPriceSnapshot: true,
      product: { select: { slug: true, productType: true, images: true } },
    },
  },
} satisfies Prisma.OrderInclude;

export const ADMIN_INCLUDE = {
  ...ORDER_INCLUDE,
  user: { select: { id: true, firstName: true, lastName: true, phone: true } },
  relatedOrder: { select: { seq: true } },
} satisfies Prisma.OrderInclude;

type OrderRow = Prisma.OrderGetPayload<{ include: typeof ORDER_INCLUDE }>;
type AdminRow = Prisma.OrderGetPayload<{ include: typeof ADMIN_INCLUDE }>;

const n = (d: Prisma.Decimal) => d.toNumber();
const cover = (images: Prisma.JsonValue) => (Array.isArray(images) && typeof images[0] === 'string' ? images[0] : null);

/** إيجار / شراء / شراء بعد تجربة: كما يظهر في عمود النوع بلوحة التحكم */
export const kindOf = (o: { orderType: string; orderSource: string }) =>
  o.orderSource === 'post_rental_buy' ? 'buy_after_trial' : o.orderType;

export function toOrderView(o: OrderRow) {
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
    items: o.items.map((i) => ({
      id: i.id, productId: i.productId, packageGameId: i.packageGameId, slug: i.product.slug,
      productType: i.product.productType, title: i.snapshotTitle, type: o.orderType,
      unitPrice: n(i.unitPriceSnapshot), cover: cover(i.product.images),
    })),
  };
}

export function toAdminView(o: AdminRow) {
  return {
    ...toOrderView(o),
    customer: { id: o.user.id, name: `${o.user.firstName} ${o.user.lastName}`, phone: o.user.phone },
    relatedOrderNumber: o.relatedOrder ? orderNumber(o.relatedOrder.seq) : null,
    allowedNext: allowedNext(o),     // الواجهة تعرض هذه الحالات فقط في قائمة التغيير
  };
}