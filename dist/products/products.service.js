var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { slugify } from '../common/utils/slugify.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ACTIVE_STATUSES } from '../orders/orders.constants.js';
import { UploadsService } from '../uploads/uploads.service.js';
const NOT_FOUND = { code: 'product_not_found', message: 'المنتج غير موجود' };
const num = (d) => d.toNumber();
const imagesOf = (p) => (Array.isArray(p.images) ? p.images : []);
const CARD_INCLUDE = {
    category: { select: { name: true, slug: true } },
    games: { select: { slotOrder: true, name: true }, orderBy: { slotOrder: 'asc' } },
};
const FULL_INCLUDE = {
    category: { select: { id: true, name: true, slug: true } },
    games: { orderBy: { slotOrder: 'asc' } },
};
function toCard(p) {
    return {
        id: p.id, slug: p.slug, name: p.name, productType: p.productType, category: p.category,
        cover: imagesOf(p)[0] ?? null,
        rentalPrice: num(p.rentalPrice), purchasePrice: num(p.purchasePrice),
        ageMin: p.ageMin, playersMin: p.playersMin, playersMax: p.playersMax, playTime: p.playTime,
        available: p.availableQuantity > 0,
        games: p.games.map((g) => ({ slot: g.slotOrder, name: g.name })),
    };
}
function toDetail(p) {
    return {
        id: p.id, slug: p.slug, name: p.name, productType: p.productType,
        category: { name: p.category.name, slug: p.category.slug },
        description: p.description, images: imagesOf(p),
        rentalPrice: num(p.rentalPrice), purchasePrice: num(p.purchasePrice),
        ageMin: p.ageMin, playersMin: p.playersMin, playersMax: p.playersMax, playTime: p.playTime,
        available: p.availableQuantity > 0,
        rulesVideoUrl: p.rulesVideoUrl,
        games: p.games.map((g) => ({
            slot: g.slotOrder, name: g.name, description: g.description, imageUrl: g.imageUrl,
            rulesVideoUrl: g.rulesVideoUrl, singlePurchasePrice: num(g.singlePurchasePrice),
        })),
    };
}
function toAdmin(p) {
    return {
        ...toDetail(p),
        categoryId: p.category.id,
        guideText: p.guideText, componentsChecklist: p.componentsChecklist,
        totalQuantity: p.totalQuantity, availableQuantity: p.availableQuantity, isActive: p.isActive,
        createdAt: p.createdAt, updatedAt: p.updatedAt,
        games: p.games.map((g) => ({
            id: g.id, slot: g.slotOrder, name: g.name, description: g.description, imageUrl: g.imageUrl,
            rulesVideoUrl: g.rulesVideoUrl, guideText: g.guideText, componentsChecklist: g.componentsChecklist,
            singlePurchasePrice: num(g.singlePurchasePrice),
        })),
    };
}
const gameData = (g, slot) => ({
    slotOrder: slot, name: g.name, description: g.description, imageUrl: g.imageUrl ?? null,
    rulesVideoUrl: g.rulesVideoUrl ?? null, guideText: g.guideText ?? null,
    componentsChecklist: g.componentsChecklist, singlePurchasePrice: g.singlePurchasePrice,
});
let ProductsService = class ProductsService {
    prisma;
    uploads;
    constructor(prisma, uploads) {
        this.prisma = prisma;
        this.uploads = uploads;
    }
    async listPublic(q) {
        const where = {
            isActive: true,
            ...(q.type && { productType: q.type }),
            ...(q.category && { category: { slug: q.category } }),
            ...(q.players !== undefined && { playersMin: { lte: q.players }, playersMax: { gte: q.players } }),
            ...(q.age !== undefined && { ageMin: { lte: q.age } }),
            ...(q.available && { availableQuantity: { gt: 0 } }),
            ...(q.q && {
                OR: [
                    { name: { contains: q.q, mode: 'insensitive' } },
                    { games: { some: { name: { contains: q.q, mode: 'insensitive' } } } },
                ],
            }),
        };
        const orderBy = q.sort === 'price_asc' ? { rentalPrice: 'asc' } : q.sort === 'price_desc' ? { rentalPrice: 'desc' } : { createdAt: 'desc' };
        const [rows, total] = await this.prisma.$transaction([
            this.prisma.product.findMany({ where, orderBy, ...toSkipTake(q), include: CARD_INCLUDE }),
            this.prisma.product.count({ where }),
        ]);
        return paginated(rows.map(toCard), total, q);
    }
    async detailPublic(slug) {
        const p = await this.prisma.product.findFirst({ where: { slug, isActive: true }, include: FULL_INCLUDE });
        if (!p)
            throw new NotFoundException(NOT_FOUND);
        return toDetail(p);
    }
    async alternatives(id) {
        const p = await this.prisma.product.findFirst({
            where: { id, isActive: true },
            select: { id: true, productType: true, categoryId: true },
        });
        if (!p)
            throw new NotFoundException(NOT_FOUND);
        const rows = await this.prisma.product.findMany({
            where: {
                id: { not: p.id }, isActive: true, productType: p.productType,
                categoryId: p.categoryId, availableQuantity: { gt: 0 },
            },
            orderBy: { createdAt: 'desc' },
            take: 3,
            include: CARD_INCLUDE,
        });
        return rows.map(toCard);
    }
    async box(slug) {
        const p = await this.prisma.product.findUnique({
            where: { slug },
            include: { games: { orderBy: { slotOrder: 'asc' } } },
        });
        if (!p)
            throw new NotFoundException(NOT_FOUND);
        if (p.productType === 'package') {
            return {
                productType: p.productType, name: p.name, slug: p.slug,
                games: p.games.map((g) => ({
                    slot: g.slotOrder, name: g.name, description: g.description, imageUrl: g.imageUrl,
                    rulesVideoUrl: g.rulesVideoUrl, guideText: g.guideText, componentsChecklist: g.componentsChecklist,
                })),
            };
        }
        return {
            productType: p.productType, name: p.name, slug: p.slug,
            rulesVideoUrl: p.rulesVideoUrl, guideText: p.guideText, componentsChecklist: p.componentsChecklist,
        };
    }
    async listAdmin(q) {
        const where = {
            ...(q.includeInactive ? {} : { isActive: true }),
            ...(q.type && { productType: q.type }),
            ...(q.categoryId && { categoryId: q.categoryId }),
            ...(q.q && {
                OR: [
                    { name: { contains: q.q, mode: 'insensitive' } },
                    { games: { some: { name: { contains: q.q, mode: 'insensitive' } } } },
                ],
            }),
        };
        const [rows, total] = await this.prisma.$transaction([
            this.prisma.product.findMany({ where, orderBy: { createdAt: 'desc' }, ...toSkipTake(q), include: CARD_INCLUDE }),
            this.prisma.product.count({ where }),
        ]);
        const items = rows.map((p) => ({
            ...toCard(p), totalQuantity: p.totalQuantity, availableQuantity: p.availableQuantity, isActive: p.isActive,
        }));
        return paginated(items, total, q);
    }
    async findAdmin(id) {
        const p = await this.prisma.product.findUnique({ where: { id }, include: FULL_INCLUDE });
        if (!p)
            throw new NotFoundException(NOT_FOUND);
        return toAdmin(p);
    }
    async create(dto) {
        const isPackage = dto.productType === 'package';
        this.assertShape(dto.productType, dto, true);
        this.assertPlayers(dto.playersMin, dto.playersMax);
        await this.assertCategory(dto.categoryId);
        await this.uploads.assertExist([...(dto.images ?? []), ...(dto.packageGames?.map((g) => g.imageUrl) ?? [])]);
        let slug = dto.slug;
        if (slug)
            await this.assertSlugFree(slug);
        else
            slug = await this.uniqueSlug(slugify(dto.name));
        try {
            const p = await this.prisma.product.create({
                data: {
                    categoryId: dto.categoryId, productType: dto.productType, name: dto.name, slug,
                    description: dto.description, ageMin: dto.ageMin, playersMin: dto.playersMin, playersMax: dto.playersMax,
                    playTime: dto.playTime, rentalPrice: dto.rentalPrice, purchasePrice: dto.purchasePrice,
                    rulesVideoUrl: dto.rulesVideoUrl, guideText: dto.guideText, componentsChecklist: dto.componentsChecklist,
                    images: dto.images ?? [],
                    totalQuantity: dto.totalQuantity, availableQuantity: dto.totalQuantity,
                    games: isPackage ? { create: dto.packageGames.map((g, i) => gameData(g, i + 1)) } : undefined,
                },
                select: { id: true },
            });
            return this.findAdmin(p.id);
        }
        catch (e) {
            if (e?.code === 'P2002')
                throw new ConflictException({ code: 'slug_taken', message: 'المعرّف (slug) مستخدم مسبقاً' });
            throw e;
        }
    }
    async update(id, dto) {
        const cur = await this.prisma.product.findUnique({ where: { id } });
        if (!cur)
            throw new NotFoundException(NOT_FOUND);
        this.assertShape(cur.productType, dto, false);
        this.assertPlayers(dto.playersMin ?? cur.playersMin, dto.playersMax ?? cur.playersMax);
        if (dto.categoryId)
            await this.assertCategory(dto.categoryId);
        if (dto.slug)
            await this.assertSlugFree(dto.slug, id);
        await this.uploads.assertExist([...(dto.images ?? []), ...(dto.packageGames?.map((g) => g.imageUrl) ?? [])]);
        const { totalQuantity, packageGames, ...rest } = dto;
        try {
            await this.prisma.$transaction(async (tx) => {
                if (totalQuantity !== undefined && totalQuantity !== cur.totalQuantity) {
                    const delta = totalQuantity - cur.totalQuantity;
                    const { count } = await tx.product.updateMany({
                        where: { id, totalQuantity: cur.totalQuantity, availableQuantity: { gte: Math.max(0, -delta) } },
                        data: { totalQuantity, availableQuantity: { increment: delta } },
                    });
                    if (count === 0) {
                        throw new ConflictException({
                            code: 'quantity_conflict',
                            message: 'لا يمكن تخفيض الكمية الإجمالية لأقل من عدد النسخ المؤجَّرة حالياً (أو تغيّرت الكمية، أعد المحاولة)',
                        });
                    }
                }
                if (Object.keys(rest).length) {
                    await tx.product.update({ where: { id }, data: rest });
                }
                if (packageGames) {
                    for (let i = 0; i < packageGames.length; i++) {
                        await tx.packageGame.update({
                            where: { productId_slotOrder: { productId: id, slotOrder: i + 1 } },
                            data: gameData(packageGames[i], i + 1),
                        });
                    }
                }
            });
        }
        catch (e) {
            if (e?.code === 'P2002')
                throw new ConflictException({ code: 'slug_taken', message: 'المعرّف (slug) مستخدم مسبقاً' });
            throw e;
        }
        return this.findAdmin(id);
    }
    async remove(id) {
        const busy = await this.prisma.orderItem.count({
            where: { productId: id, order: { status: { in: ACTIVE_STATUSES } } },
        });
        if (busy > 0) {
            throw new ConflictException({ code: 'product_has_active_orders', message: 'لا يمكن حذف منتج عليه طلبات نشطة' });
        }
        const { count } = await this.prisma.product.updateMany({ where: { id, isActive: true }, data: { isActive: false } });
        if (count === 0)
            throw new NotFoundException(NOT_FOUND);
    }
    assertShape(type, dto, creating) {
        if (type === 'package') {
            if (creating && !dto.packageGames) {
                throw new BadRequestException({ code: 'package_requires_3_games', message: 'الباقة تتطلب 3 ألعاب بالضبط' });
            }
            if (dto.rulesVideoUrl !== undefined || dto.guideText !== undefined || dto.componentsChecklist !== undefined) {
                throw new BadRequestException({
                    code: 'package_fields_not_allowed',
                    message: 'فيديو القواعد والدليل وقائمة الجرد تُدخل داخل كل لعبة صغيرة لا على مستوى الباقة',
                });
            }
            if (dto.packageGames) {
                const names = new Set(dto.packageGames.map((g) => g.name.trim().toLowerCase()));
                if (names.size !== 3) {
                    throw new BadRequestException({ code: 'duplicate_game_names', message: 'أسماء الألعاب الثلاث يجب أن تكون مختلفة' });
                }
            }
        }
        else if (dto.packageGames) {
            throw new BadRequestException({ code: 'strategy_has_no_games', message: 'اللعبة الاستراتيجية لا تحتوي ألعاباً فرعية' });
        }
    }
    assertPlayers(min, max) {
        if (min > max) {
            throw new BadRequestException({ code: 'invalid_players_range', message: 'الحد الأدنى للاعبين أكبر من الأقصى' });
        }
    }
    async assertCategory(id) {
        const c = await this.prisma.category.findUnique({ where: { id }, select: { id: true } });
        if (!c)
            throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
    }
    async assertSlugFree(slug, excludeId) {
        const clash = await this.prisma.product.findFirst({
            where: { slug, id: excludeId ? { not: excludeId } : undefined },
            select: { id: true },
        });
        if (clash)
            throw new ConflictException({ code: 'slug_taken', message: 'المعرّف (slug) مستخدم مسبقاً' });
    }
    async uniqueSlug(base) {
        const root = base || 'product';
        for (let i = 1; i <= 50; i++) {
            const candidate = i === 1 ? root : `${root}-${i}`;
            const exists = await this.prisma.product.findUnique({ where: { slug: candidate }, select: { id: true } });
            if (!exists)
                return candidate;
        }
        return `${root}-${Date.now().toString(36)}`;
    }
};
ProductsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService, UploadsService])
], ProductsService);
export { ProductsService };
//# sourceMappingURL=products.service.js.map