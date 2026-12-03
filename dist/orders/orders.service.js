var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { GOVERNORATES } from '../common/config/governorates.js';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { evaluateCart } from './cart.rules.js';
import { ACTIVE_STATUSES, MAX_ACTIVE_ORDERS, allowedNext, orderNumber, parseOrderNumber } from './orders.constants.js';
import { ADMIN_INCLUDE, ORDER_INCLUDE, POST_RENTAL_DELIVERY_FEE, toAdminView, toOrderView, TRIAL_PURCHASE_STATUSES } from './orders.mapper.js';
const NOT_FOUND = { code: 'order_not_found', message: 'الطلب غير موجود' };
const endOfDay = (s) => (s.length === 10 ? new Date(`${s}T23:59:59.999Z`) : new Date(s));
const num = (d) => d.toNumber();
const TRIAL_INCLUDE = {
    items: { include: { product: { include: { games: { orderBy: { slotOrder: 'asc' } } } } } },
    followUps: { where: { status: { not: 'Cancelled' } }, include: { items: { select: { packageGameId: true } } } },
};
const BLOCK_MESSAGES = {
    not_a_package_rental: 'الشراء بعد التجربة متاح لطلبات إيجار الباقات فقط',
    not_received_yet: 'يتاح الشراء بعد استلام البوكس',
};
let OrdersService = class OrdersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const user = await this.prisma.user.findFirst({ where: { id: userId, deletedAt: null } });
        if (!user)
            throw new UnauthorizedException({ code: 'user_not_found', message: 'الحساب غير موجود' });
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
            const unavailable = [];
            for (const id of lines.map((l) => l.product.id).sort()) {
                const n = await tx.$executeRaw `
          UPDATE "Product" SET "availableQuantity" = "availableQuantity" - 1
          WHERE id = ${id}::uuid AND "isActive" = true AND "availableQuantity" > 0`;
                if (n === 0)
                    unavailable.push(id);
            }
            if (unavailable.length) {
                throw new ConflictException({
                    code: 'out_of_stock', message: 'بعض المنتجات لم تعد متاحة', details: { unavailableProductIds: unavailable },
                });
            }
            const zero = new Prisma.Decimal(0);
            const fee = new Prisma.Decimal(GOVERNORATES[user.governorate].deliveryFee);
            let feeCharged = false;
            const created = [];
            for (const type of ['rent', 'buy']) {
                const group = lines.filter((l) => l.type === type);
                if (!group.length)
                    continue;
                const subtotal = group.reduce((s, l) => s.add(l.unitPrice), zero);
                const deliveryFee = feeCharged ? zero : fee;
                feeCharged = true;
                created.push(await tx.order.create({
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
                }));
            }
            return created;
        });
        return { orders: orders.map(toOrderView) };
    }
    async listMine(userId, q) {
        const where = { userId, ...(q.status && { status: q.status }) };
        const [rows, total] = await this.prisma.$transaction([
            this.prisma.order.findMany({ where, orderBy: { createdAt: 'desc' }, ...toSkipTake(q), include: ORDER_INCLUDE }),
            this.prisma.order.count({ where }),
        ]);
        return paginated(rows.map(toOrderView), total, q);
    }
    async findMine(userId, id) {
        const o = await this.prisma.order.findFirst({ where: { id, userId }, include: ORDER_INCLUDE });
        if (!o)
            throw new NotFoundException(NOT_FOUND);
        return toOrderView(o);
    }
    trialState(o) {
        const pkg = o.items.find((i) => i.product.productType === 'package');
        const requestedGames = new Set(o.followUps.flatMap((f) => f.items.map((i) => i.packageGameId)).filter((x) => !!x));
        const fullRequested = o.followUps.some((f) => f.items.some((i) => i.packageGameId === null));
        let blocked = null;
        if (o.orderType !== 'rent' || !pkg)
            blocked = 'not_a_package_rental';
        else if (!TRIAL_PURCHASE_STATUSES.includes(o.status))
            blocked = 'not_received_yet';
        return { pkg, requestedGames, fullRequested, blocked };
    }
    async purchaseOptions(userId, id) {
        const o = await this.prisma.order.findFirst({ where: { id, userId }, include: TRIAL_INCLUDE });
        if (!o)
            throw new NotFoundException(NOT_FOUND);
        const s = this.trialState(o);
        if (s.blocked || !s.pkg) {
            const reason = s.blocked ?? 'not_a_package_rental';
            return { eligible: false, reason, message: BLOCK_MESSAGES[reason], options: [] };
        }
        const p = s.pkg.product;
        return {
            eligible: true,
            orderNumber: orderNumber(o.seq),
            options: [
                ...p.games.map((g) => ({
                    scope: 'game', packageGameId: g.id, slot: g.slotOrder, name: g.name,
                    price: num(g.singlePurchasePrice),
                    requested: s.requestedGames.has(g.id),
                    disabled: s.fullRequested || s.requestedGames.has(g.id),
                })),
                {
                    scope: 'package', packageGameId: null, slot: null, name: p.name,
                    price: num(p.purchasePrice),
                    requested: s.fullRequested,
                    disabled: s.fullRequested || s.requestedGames.size > 0,
                },
            ],
        };
    }
    async postRentalPurchase(userId, rentalId, dto) {
        const created = await this.prisma.$transaction(async (tx) => {
            await tx.$queryRaw `SELECT id FROM "Order" WHERE id = ${rentalId}::uuid AND "userId" = ${userId}::uuid FOR UPDATE`;
            const rental = await tx.order.findFirst({ where: { id: rentalId, userId }, include: TRIAL_INCLUDE });
            if (!rental)
                throw new NotFoundException(NOT_FOUND);
            const s = this.trialState(rental);
            if (s.blocked || !s.pkg) {
                const reason = s.blocked ?? 'not_a_package_rental';
                throw new ConflictException({ code: reason, message: BLOCK_MESSAGES[reason] });
            }
            const product = s.pkg.product;
            let price;
            let title;
            let packageGameId = null;
            if (dto.scope === 'package') {
                if (dto.packageGameId) {
                    throw new BadRequestException({ code: 'unexpected_game', message: 'لا تُرسَل لعبة عند شراء الباقة كاملة' });
                }
                if (s.fullRequested || s.requestedGames.size > 0) {
                    throw new ConflictException({
                        code: 'package_purchase_conflict',
                        message: 'سبق طلب شراء من هذه الباقة، لا يمكن طلب الباقة كاملة',
                    });
                }
                price = product.purchasePrice;
                title = product.name;
            }
            else {
                const game = product.games.find((g) => g.id === dto.packageGameId);
                if (!game) {
                    throw new BadRequestException({ code: 'game_not_in_package', message: 'اللعبة ليست ضمن باقة هذا الطلب' });
                }
                if (s.fullRequested || s.requestedGames.has(game.id)) {
                    throw new ConflictException({ code: 'already_requested', message: 'سبق طلب شراء هذه اللعبة' });
                }
                price = game.singlePurchasePrice;
                title = game.name;
                packageGameId = game.id;
            }
            const fee = new Prisma.Decimal(POST_RENTAL_DELIVERY_FEE);
            return tx.order.create({
                data: {
                    userId, orderType: 'buy', orderSource: 'post_rental_buy', relatedOrderId: rental.id,
                    governorate: rental.governorate, addressDetails: rental.addressDetails, phone: rental.phone,
                    subtotal: price, deliveryFee: fee, grandTotal: price.add(fee),
                    items: { create: [{ productId: product.id, packageGameId, snapshotTitle: title, unitPriceSnapshot: price }] },
                },
                include: ORDER_INCLUDE,
            });
        });
        return toOrderView(created);
    }
    async listAdmin(q) {
        const search = [];
        if (q.q) {
            const seq = parseOrderNumber(q.q);
            if (seq)
                search.push({ seq });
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
        const where = {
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
    async findAdmin(id) {
        const o = await this.prisma.order.findUnique({ where: { id }, include: ADMIN_INCLUDE });
        if (!o)
            throw new NotFoundException(NOT_FOUND);
        return toAdminView(o);
    }
    async updateStatus(id, next) {
        await this.prisma.$transaction(async (tx) => {
            const o = await tx.order.findUnique({ where: { id }, include: { items: { select: { productId: true } } } });
            if (!o)
                throw new NotFoundException(NOT_FOUND);
            const allowed = allowedNext(o);
            if (!allowed.includes(next)) {
                throw new ConflictException({
                    code: 'invalid_transition', message: 'انتقال حالة غير مسموح', details: { from: o.status, to: next, allowed },
                });
            }
            const { count } = await tx.order.updateMany({ where: { id, status: o.status }, data: { status: next } });
            if (count === 0)
                throw new ConflictException({ code: 'status_changed', message: 'تغيّرت حالة الطلب، أعد المحاولة' });
            const fromCatalog = o.orderSource === 'catalog_cart';
            const restore = next === 'Returned_Completed' || (next === 'Cancelled' && fromCatalog);
            if (restore) {
                for (const i of o.items) {
                    await tx.product.update({ where: { id: i.productId }, data: { availableQuantity: { increment: 1 } } });
                }
            }
            if (next === 'Purchased_Completed' && fromCatalog) {
                for (const i of o.items) {
                    await tx.product.update({ where: { id: i.productId }, data: { totalQuantity: { decrement: 1 } } });
                }
            }
        });
        return this.findAdmin(id);
    }
};
OrdersService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], OrdersService);
export { OrdersService };
//# sourceMappingURL=orders.service.js.map