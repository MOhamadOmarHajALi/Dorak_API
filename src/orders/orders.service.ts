import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { GOVERNORATES } from '../common/config/governorates.js';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { Prisma } from '../generated/prisma/client.js';
import type { OrderStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { evaluateCart } from './cart.rules.js';
import { ACTIVE_STATUSES, MAX_ACTIVE_ORDERS, allowedNext, parseOrderNumber } from './orders.constants.js';
import { CreateOrderDto, ListAdminOrdersQuery, ListMyOrdersQuery } from './dto/create-order.dto.js';
import { ADMIN_INCLUDE, ORDER_INCLUDE, toAdminView, toOrderView } from './orders.mapper.js';

const NOT_FOUND = { code: 'order_not_found', message: 'الطلب غير موجود' };
const endOfDay = (s: string) => (s.length === 10 ? new Date(`${s}T23:59:59.999Z`) : new Date(s));

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  // ================================================================ العميل
  async create(userId: string, dto: CreateOrderDto) {
    const user = await this.prisma.user.findFirst({ where: { id: userId, deletedAt: null } });
    if (!user) throw new UnauthorizedException({ code: 'user_not_found', message: 'الحساب غير موجود' });

    const active = await this.prisma.order.count({ where: { userId, status: { in: ACTIVE_STATUSES } } });
    if (active >= MAX_ACTIVE_ORDERS) {
      throw new ConflictException({ code: 'too_many_active_orders', message: 'لديك عدد كبير من الطلبات النشطة، أكمل طلباتك الحالية أولاً' });
    }

    const orders = await this.prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({ where: { id: { in: dto.items.map((i) => i.productId) } } });
      const { lines, issues } = evaluateCart(dto.items, products);
      if (issues.length) {
        throw new BadRequestException({ code: 'cart_invalid', message: 'السلة تحتوي عناصر غير صالحة', details: { issues } });
      }

      // إنقاص ذرّي لكل منتج (مرتّب لتفادي الـ deadlock). أي فشل ← rollback كامل
      const unavailable: string[] = [];
      for (const id of lines.map((l) => l.product.id).sort()) {
        const n = await tx.$executeRaw`
          UPDATE "Product" SET "availableQuantity" = "availableQuantity" - 1
          WHERE id = ${id}::uuid AND "isActive" = true AND "availableQuantity" > 0`;
        if (n === 0) unavailable.push(id);
      }
      if (unavailable.length) {
        throw new ConflictException({
          code: 'out_of_stock', message: 'بعض المنتجات لم تعد متاحة', details: { unavailableProductIds: unavailable },
        });
      }

      // تقسيم السلة: طلب للإيجار وطلب للشراء، ورسم التوصيل مرة واحدة
      const zero = new Prisma.Decimal(0);
      const fee = new Prisma.Decimal(GOVERNORATES[user.governorate].deliveryFee);
      let feeCharged = false;
      const created = [];

      for (const type of ['rent', 'buy'] as const) {
        const group = lines.filter((l) => l.type === type);
        if (!group.length) continue;

        const subtotal = group.reduce((s, l) => s.add(l.unitPrice), zero);
        const deliveryFee = feeCharged ? zero : fee;
        feeCharged = true;

        created.push(
          await tx.order.create({
            data: {
              userId, orderType: type, orderSource: 'catalog_cart', governorate: user.governorate,
              addressDetails: dto.addressDetails, phone: user.phone,
              subtotal, deliveryFee, grandTotal: subtotal.add(deliveryFee),
              items: {
                create: group.map((l) => ({
                  productId: l.product.id, snapshotTitle: l.product.name, unitPriceSnapshot: l.unitPrice,
                })),
              },
            },
            include: ORDER_INCLUDE,
          }),
        );
      }
      return created;
    });

    return { orders: orders.map(toOrderView) };
  }

  async listMine(userId: string, q: ListMyOrdersQuery) {
    const where: Prisma.OrderWhereInput = { userId, ...(q.status && { status: q.status }) };
    const [rows, total] = await this.prisma.$transaction([
      this.prisma.order.findMany({ where, orderBy: { createdAt: 'desc' }, ...toSkipTake(q), include: ORDER_INCLUDE }),
      this.prisma.order.count({ where }),
    ]);
    return paginated(rows.map(toOrderView), total, q);
  }

  async findMine(userId: string, id: string) {
    const o = await this.prisma.order.findFirst({ where: { id, userId }, include: ORDER_INCLUDE });
    if (!o) throw new NotFoundException(NOT_FOUND);       // 404 لا 403: لا نكشف وجود طلبات الآخرين
    return toOrderView(o);
  }

  // ================================================================ الأدمن
  async listAdmin(q: ListAdminOrdersQuery) {
    const search: Prisma.OrderWhereInput[] = [];
    if (q.q) {
      const seq = parseOrderNumber(q.q);
      if (seq) search.push({ seq });
      search.push({
        user: {
          OR: [
            { firstName: { contains: q.q, mode: 'insensitive' } },
            { lastName: { contains: q.q, mode: 'insensitive' } },
            { phone: { contains: q.q } },
          ],
        },
      });
    }

    const where: Prisma.OrderWhereInput = {
      ...(q.status && { status: q.status }),
      ...(q.governorate && { governorate: q.governorate }),
      ...(q.kind === 'rent' && { orderType: 'rent' }),
      ...(q.kind === 'buy' && { orderType: 'buy', orderSource: 'catalog_cart' }),
      ...(q.kind === 'buy_after_trial' && { orderSource: 'post_rental_buy' }),
      ...((q.from || q.to) && {
        createdAt: { ...(q.from && { gte: new Date(q.from) }), ...(q.to && { lte: endOfDay(q.to) }) },
      }),
      ...(search.length && { OR: search }),
    };

    const [rows, total] = await this.prisma.$transaction([
      this.prisma.order.findMany({ where, orderBy: { createdAt: 'desc' }, ...toSkipTake(q), include: ADMIN_INCLUDE }),
      this.prisma.order.count({ where }),
    ]);
    return paginated(rows.map(toAdminView), total, q);
  }

  async findAdmin(id: string) {
    const o = await this.prisma.order.findUnique({ where: { id }, include: ADMIN_INCLUDE });
    if (!o) throw new NotFoundException(NOT_FOUND);
    return toAdminView(o);
  }

  /** تغيير الحالة + أثرها على المخزون، داخل Transaction واحدة وبحارس تزامن */
  async updateStatus(id: string, next: OrderStatus) {
    await this.prisma.$transaction(async (tx) => {
      const o = await tx.order.findUnique({ where: { id }, include: { items: { select: { productId: true } } } });
      if (!o) throw new NotFoundException(NOT_FOUND);

      const allowed = allowedNext(o);
      if (!allowed.includes(next)) {
        throw new ConflictException({
          code: 'invalid_transition', message: 'انتقال حالة غير مسموح', details: { from: o.status, to: next, allowed },
        });
      }

      // لا ينجح إلا إن بقيت الحالة كما قرأناها (يمنع تنفيذ الأثر مرتين)
      const { count } = await tx.order.updateMany({ where: { id, status: o.status }, data: { status: next } });
      if (count === 0) throw new ConflictException({ code: 'status_changed', message: 'تغيّرت حالة الطلب، أعد المحاولة' });

      const fromCatalog = o.orderSource === 'catalog_cart';     // وحدها خصمت من المخزون عند الإنشاء
      const restore = next === 'Returned_Completed' || (next === 'Cancelled' && fromCatalog);
      if (restore) {
        for (const i of o.items) {
          await tx.product.update({ where: { id: i.productId }, data: { availableQuantity: { increment: 1 } } });
        }
      }
      if (next === 'Purchased_Completed' && fromCatalog) {
        // خروج دائم: ينقص الإجمالي ويبقى المتاح كما هو
        for (const i of o.items) {
          await tx.product.update({ where: { id: i.productId }, data: { totalQuantity: { decrement: 1 } } });
        }
      }
    });
    return this.findAdmin(id);
  }
}