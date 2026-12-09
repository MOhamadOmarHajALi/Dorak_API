var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException, } from '@nestjs/common';
import { GOVERNORATES } from '../common/config/governorates.js';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { evaluateCart } from './cart.rules.js';
import { orderStatusNotice } from '../notifications/order-notices.js';
import { ACTIVE_STATUSES, MAX_ACTIVE_ORDERS, allowedNext, orderNumber, parseOrderNumber, } from './orders.constants.js';
import { ADMIN_INCLUDE, ORDER_INCLUDE, POST_RENTAL_DELIVERY_FEE, toAdminView, toOrderView, TRIAL_PURCHASE_STATUSES, } from './orders.mapper.js';
import { NotificationsService } from '../notifications/notifications.service.js';
const NOT_FOUND = {
    code: 'order_not_found',
    message: 'الطلب غير موجود',
};
const endOfDay = (date) => date.length === 10
    ? new Date(`${date}T23:59:59.999Z`)
    : new Date(date);
const num = (price) => price.toNumber();
const TRIAL_INCLUDE = {
    items: {
        include: {
            product: {
                include: {
                    games: {
                        orderBy: { slotOrder: 'asc' },
                    },
                },
            },
        },
    },
    followUps: {
        where: { status: { not: 'Cancelled' } },
        include: {
            items: {
                select: { packageGameId: true },
            },
        },
    },
};
const BLOCK_MESSAGES = {
    not_a_package_rental: 'الشراء بعد التجربة متاح لطلبات إيجار الباقات فقط',
    not_received_yet: 'يتاح الشراء بعد استلام البوكس',
};
let OrdersService = class OrdersService {
    prisma;
    notifications;
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
    }
    async create(userId, dto) {
        const method = dto.paymentMethod ?? 'COD';
        const user = await this.prisma.user.findFirst({
            where: {
                id: userId,
                deletedAt: null,
            },
        });
        if (!user) {
            throw new UnauthorizedException({
                code: 'user_not_found',
                message: 'الحساب غير موجود',
            });
        }
        const activeOrders = await this.prisma.order.count({
            where: {
                userId,
                status: { in: ACTIVE_STATUSES },
            },
        });
        if (activeOrders >= MAX_ACTIVE_ORDERS) {
            throw new ConflictException({
                code: 'too_many_active_orders',
                message: 'لديك عدد كبير من الطلبات النشطة، أكمل طلباتك الحالية أولاً',
            });
        }
        const orders = await this.prisma.$transaction(async (tx) => {
            const productIds = dto.items.map(item => item.productId);
            const products = await tx.product.findMany({
                where: {
                    id: { in: productIds },
                },
            });
            const { lines, issues } = evaluateCart(dto.items, products);
            if (issues.length > 0) {
                throw new BadRequestException({
                    code: 'cart_invalid',
                    message: 'السلة تحتوي عناصر غير صالحة',
                    details: { issues },
                });
            }
            const unavailable = [];
            const sortedIds = lines
                .map(line => line.product.id)
                .sort();
            for (const id of sortedIds) {
                const updated = await tx.$executeRaw `
          UPDATE "Product"
          SET "availableQuantity" = "availableQuantity" - 1
          WHERE id = ${id}::uuid
          AND "isActive" = true
          AND "availableQuantity" > 0
        `;
                if (updated === 0) {
                    unavailable.push(id);
                }
            }
            if (unavailable.length > 0) {
                throw new ConflictException({
                    code: 'out_of_stock',
                    message: 'بعض المنتجات لم تعد متاحة',
                    details: {
                        unavailableProductIds: unavailable,
                    },
                });
            }
            const zero = new Prisma.Decimal(0);
            const delivery = new Prisma.Decimal(GOVERNORATES[user.governorate].deliveryFee);
            let deliveryUsed = false;
            const createdOrders = [];
            for (const type of ['rent', 'buy']) {
                const group = lines.filter(line => line.type === type);
                if (group.length === 0)
                    continue;
                const subtotal = group.reduce((total, line) => total.add(line.lineTotal), zero);
                const deliveryFee = deliveryUsed ? zero : delivery;
                deliveryUsed = true;
                const grandTotal = subtotal.add(deliveryFee);
                const order = await tx.order.create({
                    data: {
                        userId,
                        orderType: type,
                        orderSource: 'catalog_cart',
                        governorate: user.governorate,
                        addressDetails: dto.addressDetails,
                        phone: user.phone,
                        subtotal,
                        deliveryFee,
                        grandTotal,
                        paymentMethod: method,
                        status: method === 'NEXI' ? 'Awaiting_Payment' : 'Pending_Contact',
                        payment: { create: { method, amount: grandTotal } },
                        items: {
                            create: group.map(line => ({
                                productId: line.product.id,
                                snapshotTitle: line.product.name,
                                unitPriceSnapshot: line.unitPrice,
                                rentalWeeks: line.weeks,
                            })),
                        },
                    },
                    include: ORDER_INCLUDE,
                });
                createdOrders.push(order);
            }
            return createdOrders;
        });
        const numbers = orders.map((o) => orderNumber(o.seq));
        if (method === 'COD') {
            for (const o of orders) {
                void this.notifications.notifyUser(userId, {
                    type: 'ORDER_CREATED',
                    title: 'تم استلام طلبك',
                    body: `طلبك ${orderNumber(o.seq)} قيد المراجعة، سنتواصل معك قريباً`,
                    data: { orderId: o.id },
                });
            }
            void this.notifications.notifyAdmins({
                type: 'ORDER_CREATED',
                title: 'طلب جديد',
                body: `${numbers.join('، ')} من ${user.firstName} ${user.lastName}`,
                data: { orderIds: orders.map((o) => o.id) },
            });
        }
        else {
            for (const o of orders) {
                void this.notifications.notifyUser(userId, {
                    type: 'ORDER_CREATED',
                    title: 'أكمل الدفع',
                    body: `تم حجز طلبك ${orderNumber(o.seq)}، أكمل الدفع خلال 30 دقيقة`,
                    data: { orderId: o.id },
                });
            }
        }
        return { orders: orders.map(toOrderView) };
        return {
            orders: orders.map(toOrderView),
        };
    }
    async listMine(userId, q) {
        const where = {
            userId,
            ...(q.status && { status: q.status }),
        };
        const [orders, total] = await this.prisma.$transaction([
            this.prisma.order.findMany({
                where,
                orderBy: { createdAt: 'desc' },
                ...toSkipTake(q),
                include: ORDER_INCLUDE,
            }),
            this.prisma.order.count({ where }),
        ]);
        return paginated(orders.map(toOrderView), total, q);
    }
    async findMine(userId, id) {
        const order = await this.prisma.order.findFirst({
            where: { id, userId },
            include: ORDER_INCLUDE,
        });
        if (!order) {
            throw new NotFoundException(NOT_FOUND);
        }
        return toOrderView(order);
    }
    trialState(order) {
        const packageItem = order.items.find(item => item.product.productType === 'package');
        const requestedGames = new Set(order.followUps
            .flatMap(followUp => followUp.items.map(item => item.packageGameId))
            .filter((id) => !!id));
        const fullRequested = order.followUps.some(followUp => followUp.items.some(item => item.packageGameId === null));
        let blocked = null;
        if (order.orderType !== 'rent' || !packageItem) {
            blocked = 'not_a_package_rental';
        }
        else if (!TRIAL_PURCHASE_STATUSES.includes(order.status)) {
            blocked = 'not_received_yet';
        }
        return {
            pkg: packageItem,
            requestedGames,
            fullRequested,
            blocked,
        };
    }
    async purchaseOptions(userId, id) {
        const order = await this.prisma.order.findFirst({
            where: { id, userId },
            include: TRIAL_INCLUDE,
        });
        if (!order) {
            throw new NotFoundException(NOT_FOUND);
        }
        const state = this.trialState(order);
        if (state.blocked || !state.pkg) {
            const reason = state.blocked ?? 'not_a_package_rental';
            return {
                eligible: false,
                reason,
                message: BLOCK_MESSAGES[reason],
                options: [],
            };
        }
        const product = state.pkg.product;
        const games = product.games.map(game => ({
            scope: 'game',
            packageGameId: game.id,
            slot: game.slotOrder,
            name: game.name,
            price: num(game.singlePurchasePrice),
            requested: state.requestedGames.has(game.id),
            disabled: state.fullRequested ||
                state.requestedGames.has(game.id),
        }));
        const packageOption = {
            scope: 'package',
            packageGameId: null,
            slot: null,
            name: product.name,
            price: num(product.purchasePrice),
            requested: state.fullRequested,
            disabled: state.fullRequested ||
                state.requestedGames.size > 0,
        };
        return {
            eligible: true,
            orderNumber: orderNumber(order.seq),
            options: [...games, packageOption],
        };
    }
    async postRentalPurchase(userId, rentalId, dto) {
        const created = await this.prisma.$transaction(async (tx) => {
            await tx.$queryRaw `
        SELECT id FROM "Order"
        WHERE id = ${rentalId}::uuid
        AND "userId" = ${userId}::uuid
        FOR UPDATE
      `;
            const rental = await tx.order.findFirst({
                where: { id: rentalId, userId },
                include: TRIAL_INCLUDE,
            });
            if (!rental) {
                throw new NotFoundException(NOT_FOUND);
            }
            const state = this.trialState(rental);
            if (state.blocked || !state.pkg) {
                const reason = state.blocked ?? 'not_a_package_rental';
                throw new ConflictException({
                    code: reason,
                    message: BLOCK_MESSAGES[reason],
                });
            }
            const product = state.pkg.product;
            let price;
            let title;
            let packageGameId = null;
            if (dto.scope === 'package') {
                if (dto.packageGameId) {
                    throw new BadRequestException({
                        code: 'unexpected_game',
                        message: 'لا تُرسَل لعبة عند شراء الباقة كاملة',
                    });
                }
                if (state.fullRequested || state.requestedGames.size > 0) {
                    throw new ConflictException({
                        code: 'package_purchase_conflict',
                        message: 'سبق طلب شراء من هذه الباقة، لا يمكن طلب الباقة كاملة',
                    });
                }
                price = product.purchasePrice;
                title = product.name;
            }
            else {
                const game = product.games.find(item => item.id === dto.packageGameId);
                if (!game) {
                    throw new BadRequestException({
                        code: 'game_not_in_package',
                        message: 'اللعبة ليست ضمن باقة هذا الطلب',
                    });
                }
                if (state.fullRequested ||
                    state.requestedGames.has(game.id)) {
                    throw new ConflictException({
                        code: 'already_requested',
                        message: 'سبق طلب شراء هذه اللعبة',
                    });
                }
                price = game.singlePurchasePrice;
                title = game.name;
                packageGameId = game.id;
            }
            const deliveryFee = new Prisma.Decimal(POST_RENTAL_DELIVERY_FEE);
            return tx.order.create({
                data: {
                    userId,
                    orderType: 'buy',
                    orderSource: 'post_rental_buy',
                    relatedOrderId: rental.id,
                    governorate: rental.governorate,
                    addressDetails: rental.addressDetails,
                    phone: rental.phone,
                    subtotal: price,
                    deliveryFee,
                    grandTotal: price.add(deliveryFee),
                    items: {
                        create: [{
                                productId: product.id,
                                packageGameId,
                                snapshotTitle: title,
                                unitPriceSnapshot: price,
                            }],
                    },
                    payment: {
                        create: { method: 'COD', amount: price.add(deliveryFee) },
                    },
                },
                include: ORDER_INCLUDE,
            });
        });
        void this.notifications.notifyAdmins({
            type: 'ORDER_CREATED',
            title: 'طلب شراء بعد التجربة',
            body: `طلب جديد ${orderNumber(created.seq)}`,
            data: { orderId: created.id },
        });
        return toOrderView(created);
    }
    async listAdmin(q) {
        const search = [];
        if (q.q) {
            const seq = parseOrderNumber(q.q);
            if (seq) {
                search.push({ seq });
            }
            search.push({
                user: {
                    OR: [
                        {
                            firstName: {
                                contains: q.q,
                                mode: 'insensitive',
                            },
                        },
                        {
                            lastName: {
                                contains: q.q,
                                mode: 'insensitive',
                            },
                        },
                        {
                            phone: {
                                contains: q.q,
                            },
                        },
                    ],
                },
            });
        }
        const where = {
            ...(q.status && { status: q.status }),
            ...(q.governorate && {
                governorate: q.governorate,
            }),
            ...(q.kind === 'rent' && {
                orderType: 'rent',
            }),
            ...(q.kind === 'buy' && {
                orderType: 'buy',
                orderSource: 'catalog_cart',
            }),
            ...(q.kind === 'buy_after_trial' && {
                orderSource: 'post_rental_buy',
            }),
            ...((q.from || q.to) && {
                createdAt: {
                    ...(q.from && {
                        gte: new Date(q.from),
                    }),
                    ...(q.to && {
                        lte: endOfDay(q.to),
                    }),
                },
            }),
            ...(search.length > 0 && {
                OR: search,
            }),
        };
        const [orders, total] = await this.prisma.$transaction([
            this.prisma.order.findMany({
                where,
                orderBy: { createdAt: 'desc' },
                ...toSkipTake(q),
                include: ADMIN_INCLUDE,
            }),
            this.prisma.order.count({ where }),
        ]);
        return paginated(orders.map(toAdminView), total, q);
    }
    async findAdmin(id) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: ADMIN_INCLUDE,
        });
        if (!order) {
            throw new NotFoundException(NOT_FOUND);
        }
        return toAdminView(order);
    }
    async updateStatus(id, next) {
        const orderInfo = await this.prisma.$transaction(async (tx) => {
            const order = await tx.order.findUnique({
                where: { id },
                include: {
                    items: {
                        select: { productId: true },
                    },
                },
            });
            if (!order) {
                throw new NotFoundException(NOT_FOUND);
            }
            const allowed = allowedNext(order);
            if (!allowed.includes(next)) {
                throw new ConflictException({
                    code: 'invalid_transition',
                    message: 'انتقال حالة غير مسموح',
                    details: {
                        from: order.status,
                        to: next,
                        allowed,
                    },
                });
            }
            const result = await tx.order.updateMany({
                where: {
                    id,
                    status: order.status,
                },
                data: {
                    status: next,
                },
            });
            if (result.count === 0) {
                throw new ConflictException({
                    code: 'status_changed',
                    message: 'تغيّرت حالة الطلب، أعد المحاولة',
                });
            }
            const fromCatalog = order.orderSource === 'catalog_cart';
            const restore = next === 'Returned_Completed' ||
                (next === 'Cancelled' && fromCatalog);
            if (restore) {
                for (const item of order.items) {
                    await tx.product.update({
                        where: { id: item.productId },
                        data: {
                            availableQuantity: { increment: 1 },
                        },
                    });
                }
            }
            if (next === 'Purchased_Completed' && fromCatalog) {
                for (const item of order.items) {
                    await tx.product.update({
                        where: { id: item.productId },
                        data: {
                            totalQuantity: { decrement: 1 },
                        },
                    });
                }
            }
            return {
                userId: order.userId,
                seq: order.seq,
            };
        });
        const notice = orderStatusNotice(next, orderNumber(orderInfo.seq));
        if (notice) {
            void this.notifications.notifyUser(orderInfo.userId, {
                type: 'ORDER_STATUS_CHANGED',
                ...notice,
                data: { orderId: id, status: next },
            });
        }
        return this.findAdmin(id);
    }
};
OrdersService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService, NotificationsService])
], OrdersService);
export { OrdersService };
//# sourceMappingURL=orders.service.js.map