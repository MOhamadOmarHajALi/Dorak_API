import { GOVERNORATES } from '../common/config/governorates.js';
import type { OrderStatus, Prisma } from '../generated/prisma/client.js';
import { allowedNext, orderNumber } from './orders.constants.js';

// الحالات التي تسمح بشراء المنتج بعد تجربة الإيجار
export const TRIAL_PURCHASE_STATUSES: OrderStatus[] = [
  'Rental_Active',
  'Returned_Completed',
];

// لا توجد رسوم توصيل إضافية عند الشراء بعد التجربة
export const POST_RENTAL_DELIVERY_FEE = 0;

// البيانات التي نحتاجها عند جلب الطلب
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
} satisfies Prisma.OrderInclude;

// البيانات الإضافية التي تحتاجها لوحة الإدارة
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
} satisfies Prisma.OrderInclude;

// أنواع البيانات التي ترجع من Prisma
type OrderRow = Prisma.OrderGetPayload<{
  include: typeof ORDER_INCLUDE;
}>;

type AdminRow = Prisma.OrderGetPayload<{
  include: typeof ADMIN_INCLUDE;
}>;

// تحويل Decimal إلى Number
const n = (value: Prisma.Decimal) => value.toNumber();

// استخراج أول صورة من مصفوفة الصور
const cover = (images: Prisma.JsonValue) => {
  if (!Array.isArray(images)) return null;

  if (typeof images[0] !== 'string') return null;

  return images[0];
};

// تحديد نوع الطلب الذي سيظهر للواجهة
export const kindOf = (order: {
  orderType: string;
  orderSource: string;
}) => {
  if (order.orderSource === 'post_rental_buy') {
    return 'buy_after_trial';
  }

  return order.orderType;
};

// تحويل بيانات الطلب إلى شكل مناسب للواجهة
export function toOrderView(order: OrderRow) {
  const canBuyAfterTrial =
    order.orderType === 'rent' &&
    TRIAL_PURCHASE_STATUSES.includes(order.status) &&
    order.items.some(
      (item) => item.product.productType === 'package',
    );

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

// تحويل الطلب إلى شكل خاص بلوحة الإدارة
export function toAdminView(order: AdminRow) {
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