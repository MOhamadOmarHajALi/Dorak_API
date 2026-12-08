var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { slugify } from '../common/utils/slugify.js';
import { ACTIVE_STATUSES } from '../orders/orders.constants.js';
import { UploadsService } from '../uploads/uploads.service.js';
const NOT_FOUND = {
    code: 'product_not_found',
    message: 'المنتج غير موجود',
};
const CARD_INCLUDE = {
    category: {
        select: {
            name: true,
            slug: true,
        },
    },
    games: {
        select: {
            slotOrder: true,
            name: true,
        },
        orderBy: {
            slotOrder: 'asc',
        },
    },
};
const FULL_INCLUDE = {
    category: {
        select: {
            id: true,
            name: true,
            slug: true,
        },
    },
    games: {
        orderBy: {
            slotOrder: 'asc',
        },
    },
};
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
        };
        if (q.type) {
            where.productType = q.type;
        }
        if (q.category) {
            where.category = { slug: q.category };
        }
        if (q.players !== undefined) {
            where.playersMin = { lte: q.players };
            where.playersMax = { gte: q.players };
        }
        if (q.age !== undefined) {
            where.ageMin = { lte: q.age };
        }
        if (q.available) {
            where.availableQuantity = { gt: 0 };
        }
        if (q.q) {
            where.OR = [
                {
                    name: {
                        contains: q.q,
                        mode: 'insensitive',
                    },
                },
                {
                    games: {
                        some: {
                            name: {
                                contains: q.q,
                                mode: 'insensitive',
                            },
                        },
                    },
                },
            ];
        }
        let orderBy = {
            createdAt: 'desc',
        };
        if (q.sort === 'price_asc') {
            orderBy = { rentalPrice: 'asc' };
        }
        if (q.sort === 'price_desc') {
            orderBy = { rentalPrice: 'desc' };
        }
        const [rows, total] = await this.prisma.$transaction([
            this.prisma.product.findMany({
                where,
                orderBy,
                ...toSkipTake(q),
                include: CARD_INCLUDE,
            }),
            this.prisma.product.count({ where }),
        ]);
        const items = rows.map((p) => {
            const images = Array.isArray(p.images)
                ? p.images
                : [];
            return {
                id: p.id,
                slug: p.slug,
                name: p.name,
                productType: p.productType,
                category: p.category,
                cover: images[0] ?? null,
                rentalPrice: p.rentalPrice.toNumber(),
                purchasePrice: p.purchasePrice.toNumber(),
                ageMin: p.ageMin,
                playersMin: p.playersMin,
                playersMax: p.playersMax,
                playTime: p.playTime,
                available: p.availableQuantity > 0,
                games: p.games.map((game) => ({
                    slot: game.slotOrder,
                    name: game.name,
                })),
            };
        });
        return paginated(items, total, q);
    }
    async detailPublic(slug) {
        const product = await this.prisma.product.findFirst({
            where: {
                slug,
                isActive: true,
            },
            include: FULL_INCLUDE,
        });
        if (!product) {
            throw new NotFoundException(NOT_FOUND);
        }
        const images = Array.isArray(product.images)
            ? product.images
            : [];
        return {
            id: product.id,
            slug: product.slug,
            name: product.name,
            productType: product.productType,
            category: {
                name: product.category.name,
                slug: product.category.slug,
            },
            description: product.description,
            images,
            rentalPrice: product.rentalPrice.toNumber(),
            purchasePrice: product.purchasePrice.toNumber(),
            ageMin: product.ageMin,
            playersMin: product.playersMin,
            playersMax: product.playersMax,
            playTime: product.playTime,
            available: product.availableQuantity > 0,
            rulesVideoUrl: product.rulesVideoUrl,
            games: product.games.map((game) => ({
                slot: game.slotOrder,
                name: game.name,
                description: game.description,
                imageUrl: game.imageUrl,
                rulesVideoUrl: game.rulesVideoUrl,
                singlePurchasePrice: game.singlePurchasePrice.toNumber(),
            })),
        };
    }
    async alternatives(id) {
        const current = await this.prisma.product.findFirst({
            where: {
                id,
                isActive: true,
            },
            select: {
                id: true,
                productType: true,
                categoryId: true,
            },
        });
        if (!current) {
            throw new NotFoundException(NOT_FOUND);
        }
        const products = await this.prisma.product.findMany({
            where: {
                id: { not: current.id },
                isActive: true,
                productType: current.productType,
                categoryId: current.categoryId,
                availableQuantity: { gt: 0 },
            },
            orderBy: {
                createdAt: 'desc',
            },
            take: 3,
            include: CARD_INCLUDE,
        });
        return products.map((p) => {
            const images = Array.isArray(p.images)
                ? p.images
                : [];
            return {
                id: p.id,
                slug: p.slug,
                name: p.name,
                productType: p.productType,
                category: p.category,
                cover: images[0] ?? null,
                rentalPrice: p.rentalPrice.toNumber(),
                purchasePrice: p.purchasePrice.toNumber(),
                ageMin: p.ageMin,
                playersMin: p.playersMin,
                playersMax: p.playersMax,
                playTime: p.playTime,
                available: p.availableQuantity > 0,
                games: p.games.map((game) => ({
                    slot: game.slotOrder,
                    name: game.name,
                })),
            };
        });
    }
    async box(slug) {
        const product = await this.prisma.product.findUnique({
            where: { slug },
            include: {
                games: {
                    orderBy: {
                        slotOrder: 'asc',
                    },
                },
            },
        });
        if (!product) {
            throw new NotFoundException(NOT_FOUND);
        }
        if (product.productType === 'package') {
            return {
                productType: product.productType,
                name: product.name,
                slug: product.slug,
                games: product.games.map((game) => ({
                    slot: game.slotOrder,
                    name: game.name,
                    description: game.description,
                    imageUrl: game.imageUrl,
                    rulesVideoUrl: game.rulesVideoUrl,
                    guideText: game.guideText,
                    componentsChecklist: game.componentsChecklist,
                })),
            };
        }
        return {
            productType: product.productType,
            name: product.name,
            slug: product.slug,
            rulesVideoUrl: product.rulesVideoUrl,
            guideText: product.guideText,
            componentsChecklist: product.componentsChecklist,
        };
    }
    async listAdmin(q) {
        const where = {};
        if (!q.includeInactive) {
            where.isActive = true;
        }
        if (q.type) {
            where.productType = q.type;
        }
        if (q.categoryId) {
            where.categoryId = q.categoryId;
        }
        if (q.q) {
            where.OR = [
                {
                    name: {
                        contains: q.q,
                        mode: 'insensitive',
                    },
                },
                {
                    games: {
                        some: {
                            name: {
                                contains: q.q,
                                mode: 'insensitive',
                            },
                        },
                    },
                },
            ];
        }
        const [rows, total] = await this.prisma.$transaction([
            this.prisma.product.findMany({
                where,
                orderBy: {
                    createdAt: 'desc',
                },
                ...toSkipTake(q),
                include: CARD_INCLUDE,
            }),
            this.prisma.product.count({ where }),
        ]);
        const items = rows.map((p) => {
            const images = Array.isArray(p.images)
                ? p.images
                : [];
            return {
                id: p.id,
                slug: p.slug,
                name: p.name,
                productType: p.productType,
                category: p.category,
                cover: images[0] ?? null,
                rentalPrice: p.rentalPrice.toNumber(),
                purchasePrice: p.purchasePrice.toNumber(),
                ageMin: p.ageMin,
                playersMin: p.playersMin,
                playersMax: p.playersMax,
                playTime: p.playTime,
                available: p.availableQuantity > 0,
                games: p.games.map((game) => ({
                    slot: game.slotOrder,
                    name: game.name,
                })),
                totalQuantity: p.totalQuantity,
                availableQuantity: p.availableQuantity,
                isActive: p.isActive,
            };
        });
        return paginated(items, total, q);
    }
    async findAdmin(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: FULL_INCLUDE,
        });
        if (!product) {
            throw new NotFoundException(NOT_FOUND);
        }
        const images = Array.isArray(product.images)
            ? product.images
            : [];
        return {
            id: product.id,
            slug: product.slug,
            name: product.name,
            productType: product.productType,
            category: {
                name: product.category.name,
                slug: product.category.slug,
            },
            categoryId: product.category.id,
            description: product.description,
            images,
            rentalPrice: product.rentalPrice.toNumber(),
            purchasePrice: product.purchasePrice.toNumber(),
            ageMin: product.ageMin,
            playersMin: product.playersMin,
            playersMax: product.playersMax,
            playTime: product.playTime,
            available: product.availableQuantity > 0,
            rulesVideoUrl: product.rulesVideoUrl,
            guideText: product.guideText,
            componentsChecklist: product.componentsChecklist,
            totalQuantity: product.totalQuantity,
            availableQuantity: product.availableQuantity,
            isActive: product.isActive,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt,
            games: product.games.map((game) => ({
                id: game.id,
                slot: game.slotOrder,
                name: game.name,
                description: game.description,
                imageUrl: game.imageUrl,
                rulesVideoUrl: game.rulesVideoUrl,
                guideText: game.guideText,
                componentsChecklist: game.componentsChecklist,
                singlePurchasePrice: game.singlePurchasePrice.toNumber(),
            })),
        };
    }
    async create(dto) {
        const isPackage = dto.productType === 'package';
        if (isPackage) {
            if (!dto.packageGames) {
                throw new BadRequestException({
                    code: 'package_requires_3_games',
                    message: 'الباقة تتطلب 3 ألعاب بالضبط',
                });
            }
            if (dto.rulesVideoUrl !== undefined ||
                dto.guideText !== undefined ||
                dto.componentsChecklist !== undefined) {
                throw new BadRequestException({
                    code: 'package_fields_not_allowed',
                    message: 'بيانات الدليل والجرد تُدخل داخل كل لعبة',
                });
            }
            const names = dto.packageGames.map((game) => game.name.trim().toLowerCase());
            if (new Set(names).size !== 3) {
                throw new BadRequestException({
                    code: 'duplicate_game_names',
                    message: 'أسماء الألعاب الثلاث يجب أن تكون مختلفة',
                });
            }
        }
        else if (dto.packageGames) {
            throw new BadRequestException({
                code: 'strategy_has_no_games',
                message: 'اللعبة الاستراتيجية لا تحتوي ألعاباً فرعية',
            });
        }
        if (dto.playersMin > dto.playersMax) {
            throw new BadRequestException({
                code: 'invalid_players_range',
                message: 'الحد الأدنى للاعبين أكبر من الأقصى',
            });
        }
        const category = await this.prisma.category.findUnique({
            where: { id: dto.categoryId },
            select: { id: true },
        });
        if (!category) {
            throw new NotFoundException({
                code: 'category_not_found',
                message: 'التصنيف غير موجود',
            });
        }
        const uploadedPaths = [
            ...(dto.images ?? []),
            ...(dto.packageGames?.map((game) => game.imageUrl) ?? []),
        ];
        await this.uploads.assertExist(uploadedPaths);
        let slug = dto.slug;
        if (slug) {
            const existing = await this.prisma.product.findFirst({
                where: { slug },
                select: { id: true },
            });
            if (existing) {
                throw new ConflictException({
                    code: 'slug_taken',
                    message: 'المعرّف مستخدم مسبقاً',
                });
            }
        }
        else {
            const base = slugify(dto.name) || 'product';
            slug = base;
            let counter = 2;
            while (await this.prisma.product.findUnique({
                where: { slug },
                select: { id: true },
            })) {
                slug = `${base}-${counter}`;
                counter++;
            }
        }
        try {
            const created = await this.prisma.product.create({
                data: {
                    categoryId: dto.categoryId,
                    productType: dto.productType,
                    name: dto.name,
                    slug,
                    description: dto.description,
                    ageMin: dto.ageMin,
                    playersMin: dto.playersMin,
                    playersMax: dto.playersMax,
                    playTime: dto.playTime,
                    rentalPrice: dto.rentalPrice,
                    purchasePrice: dto.purchasePrice,
                    rulesVideoUrl: dto.rulesVideoUrl,
                    guideText: dto.guideText,
                    componentsChecklist: dto.componentsChecklist,
                    images: dto.images ?? [],
                    totalQuantity: dto.totalQuantity,
                    availableQuantity: dto.totalQuantity,
                    games: isPackage
                        ? {
                            create: dto.packageGames.map((game, index) => ({
                                slotOrder: index + 1,
                                name: game.name,
                                description: game.description,
                                imageUrl: game.imageUrl ?? null,
                                rulesVideoUrl: game.rulesVideoUrl ?? null,
                                guideText: game.guideText ?? null,
                                componentsChecklist: game.componentsChecklist,
                                singlePurchasePrice: game.singlePurchasePrice,
                            })),
                        }
                        : undefined,
                },
                select: {
                    id: true,
                },
            });
            return this.findAdmin(created.id);
        }
        catch (error) {
            if (error?.code === 'P2002') {
                throw new ConflictException({
                    code: 'slug_taken',
                    message: 'المعرّف مستخدم مسبقاً',
                });
            }
            throw error;
        }
    }
    async update(id, dto) {
        const current = await this.prisma.product.findUnique({
            where: { id },
        });
        if (!current) {
            throw new NotFoundException(NOT_FOUND);
        }
        if (current.productType === 'package') {
            if (dto.rulesVideoUrl !== undefined ||
                dto.guideText !== undefined ||
                dto.componentsChecklist !== undefined) {
                throw new BadRequestException({
                    code: 'package_fields_not_allowed',
                    message: 'بيانات الدليل والجرد تُدخل داخل كل لعبة',
                });
            }
            if (dto.packageGames) {
                const names = dto.packageGames.map((game) => game.name.trim().toLowerCase());
                if (new Set(names).size !== 3) {
                    throw new BadRequestException({
                        code: 'duplicate_game_names',
                        message: 'أسماء الألعاب الثلاث يجب أن تكون مختلفة',
                    });
                }
            }
        }
        else if (dto.packageGames) {
            throw new BadRequestException({
                code: 'strategy_has_no_games',
                message: 'اللعبة الاستراتيجية لا تحتوي ألعاباً فرعية',
            });
        }
        const nextMin = dto.playersMin ?? current.playersMin;
        const nextMax = dto.playersMax ?? current.playersMax;
        if (nextMin > nextMax) {
            throw new BadRequestException({
                code: 'invalid_players_range',
                message: 'الحد الأدنى للاعبين أكبر من الأقصى',
            });
        }
        if (dto.categoryId) {
            const category = await this.prisma.category.findUnique({
                where: { id: dto.categoryId },
                select: { id: true },
            });
            if (!category) {
                throw new NotFoundException({
                    code: 'category_not_found',
                    message: 'التصنيف غير موجود',
                });
            }
        }
        if (dto.slug) {
            const existing = await this.prisma.product.findFirst({
                where: {
                    slug: dto.slug,
                    id: { not: id },
                },
                select: { id: true },
            });
            if (existing) {
                throw new ConflictException({
                    code: 'slug_taken',
                    message: 'المعرّف مستخدم مسبقاً',
                });
            }
        }
        const uploadedPaths = [
            ...(dto.images ?? []),
            ...(dto.packageGames?.map((game) => game.imageUrl) ?? []),
        ];
        await this.uploads.assertExist(uploadedPaths);
        const { totalQuantity, packageGames, ...rest } = dto;
        try {
            await this.prisma.$transaction(async (tx) => {
                if (totalQuantity !== undefined && totalQuantity !== current.totalQuantity) {
                    const difference = totalQuantity - current.totalQuantity;
                    const result = await tx.product.updateMany({
                        where: {
                            id,
                            totalQuantity: current.totalQuantity,
                            availableQuantity: {
                                gte: Math.max(0, -difference),
                            },
                        },
                        data: {
                            totalQuantity,
                            availableQuantity: {
                                increment: difference,
                            },
                        },
                    });
                    if (result.count === 0) {
                        throw new ConflictException({
                            code: 'quantity_conflict',
                            message: 'لا يمكن تخفيض الكمية إلى أقل من عدد النسخ المؤجرة حالياً',
                        });
                    }
                }
                if (Object.keys(rest).length > 0) {
                    await tx.product.update({
                        where: { id },
                        data: rest,
                    });
                }
                if (packageGames) {
                    for (let i = 0; i < packageGames.length; i++) {
                        const game = packageGames[i];
                        await tx.packageGame.update({
                            where: {
                                productId_slotOrder: {
                                    productId: id,
                                    slotOrder: i + 1,
                                },
                            },
                            data: {
                                slotOrder: i + 1,
                                name: game.name,
                                description: game.description,
                                imageUrl: game.imageUrl ?? null,
                                rulesVideoUrl: game.rulesVideoUrl ?? null,
                                guideText: game.guideText ?? null,
                                componentsChecklist: game.componentsChecklist,
                                singlePurchasePrice: game.singlePurchasePrice,
                            },
                        });
                    }
                }
            });
        }
        catch (error) {
            if (error?.code === 'P2002') {
                throw new ConflictException({
                    code: 'slug_taken',
                    message: 'المعرّف مستخدم مسبقاً',
                });
            }
            throw error;
        }
        return this.findAdmin(id);
    }
    async remove(id) {
        const busy = await this.prisma.orderItem.count({
            where: {
                productId: id,
                order: {
                    status: {
                        in: ACTIVE_STATUSES,
                    },
                },
            },
        });
        if (busy > 0) {
            throw new ConflictException({
                code: 'product_has_active_orders',
                message: 'لا يمكن حذف منتج عليه طلبات نشطة',
            });
        }
        const result = await this.prisma.product.updateMany({
            where: {
                id,
                isActive: true,
            },
            data: {
                isActive: false,
            },
        });
        if (result.count === 0) {
            throw new NotFoundException(NOT_FOUND);
        }
    }
};
ProductsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        UploadsService])
], ProductsService);
export { ProductsService };
//# sourceMappingURL=products.service.js.map