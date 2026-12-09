import type { OrderStatus, OrderType } from '../generated/prisma/client.js';

export const MAX_CART_ITEMS = 6;
export const MAX_ACTIVE_ORDERS = 5;
const ORDER_NUMBER_BASE = 1000;

export const orderNumber = (seq: number) => `DRK-${ORDER_NUMBER_BASE + seq}`;

/** يقبل DRK-1042 أو #DRK-1042 أو 1042 */
export function parseOrderNumber(text: string): number | null {
  const m = text.trim().match(/^#?(?:DRK-)?(\d{4,9})$/i);
  const seq = m ? Number(m[1]) - ORDER_NUMBER_BASE : 0;
  return seq > 0 ? seq : null;
}
export const MAX_RENTAL_WEEKS = 4;
export const ACTIVE_STATUSES: OrderStatus[] = [
  'Awaiting_Payment', 'Pending_Contact', 'Confirmed', 'Out_for_Delivery', 'Rental_Active',
];
const RENT_FLOW: OrderStatus[] = ['Pending_Contact', 'Confirmed', 'Out_for_Delivery', 'Rental_Active', 'Returned_Completed'];
const BUY_FLOW: OrderStatus[] = ['Pending_Contact', 'Confirmed', 'Out_for_Delivery', 'Purchased_Completed'];
const CANCELLABLE: OrderStatus[] = ['Pending_Contact', 'Confirmed', 'Out_for_Delivery'];

/** الحالات التالية المسموحة لطلب (الإيجار والشراء مساران مختلفان) */
export function allowedNext(o: { orderType: OrderType; status: OrderStatus }): OrderStatus[] {
  if (o.status === 'Awaiting_Payment') return ['Cancelled']; // الأدمن يستطيع الإلغاء فقط
  const flow = o.orderType === 'rent' ? RENT_FLOW : BUY_FLOW;
  const i = flow.indexOf(o.status);
  if (i === -1 || i === flow.length - 1) return [];           // Cancelled أو حالة نهائية
  return CANCELLABLE.includes(o.status) ? [flow[i + 1], 'Cancelled'] : [flow[i + 1]];
}