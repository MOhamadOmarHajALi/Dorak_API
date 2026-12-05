
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

import {
  CreateProductDto,
  ListAdminProductsQuery,
  ListProductsQuery,
  UpdateProductDto,
} from './dto/products.dto.js';

import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { slugify } from '../common/utils/slugify.js';
import { ACTIVE_STATUSES } from '../orders/orders.constants.js';
import { UploadsService } from '../uploads/uploads.service.js';

// رسالة المنتج غير الموجود
const NOT_FOUND = {
  code: 'product_not_found',
  message: 'المنتج غير موجود',
};

// البيانات المطلوبة لبطاقة المنتج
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
} satisfies Prisma.ProductInclude;

// البيانات الكاملة للمنتج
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
} satisfies Prisma.ProductInclude;

type CardProduct = Prisma.ProductGetPayload<{
  include: typeof CARD_INCLUDE;
}>;

type FullProduct = Prisma.ProductGetPayload<{
  include: typeof FULL_INCLUDE;
}>;

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploads: UploadsService,
  ) {}

  // ==========================================
  // 1. عرض المنتجات العامة
  // ==========================================

  async listPublic(q: ListProductsQuery) {
    const where: Prisma.ProductWhereInput = {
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

    let orderBy: Prisma.ProductOrderByWithRelationInput = {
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

    const items = rows.map((p: CardProduct) => {
      const images = Array.isArray(p.images)
        ? (p.images as string[])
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

  // ==========================================
  // 2. تفاصيل منتج واحد
  // ==========================================

  async detailPublic(slug: string) {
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
      ? (product.images as string[])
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

  // ==========================================
  // 3. المنتجات البديلة
  // ==========================================

  async alternatives(id: string) {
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

    return products.map((p: CardProduct) => {
      const images = Array.isArray(p.images)
        ? (p.images as string[])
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

  // ==========================================
  // 4. محتويات صندوق المنتج
  // ==========================================

  async box(slug: string) {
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

  // ==========================================
  // 5. عرض المنتجات في لوحة الإدارة
  // ==========================================

  async listAdmin(q: ListAdminProductsQuery) {
    const where: Prisma.ProductWhereInput = {};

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

    const items = rows.map((p: CardProduct) => {
      const images = Array.isArray(p.images)
        ? (p.images as string[])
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

  // ==========================================
  // 6. تفاصيل المنتج في لوحة الإدارة
  // ==========================================

  async findAdmin(id: string) {
    const product: FullProduct | null =
      await this.prisma.product.findUnique({
        where: { id },
        include: FULL_INCLUDE,
      });

    if (!product) {
      throw new NotFoundException(NOT_FOUND);
    }

    const images = Array.isArray(product.images)
      ? (product.images as string[])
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

  // ==========================================
  // 7. إنشاء منتج جديد
  // ==========================================

  async create(dto: CreateProductDto) {
    const isPackage = dto.productType === 'package';

    // التحقق من الألعاب الفرعية
    if (isPackage) {
      if (!dto.packageGames) {
        throw new BadRequestException({
          code: 'package_requires_3_games',
          message: 'الباقة تتطلب 3 ألعاب بالضبط',
        });
      }

      if (
        dto.rulesVideoUrl !== undefined ||
        dto.guideText !== undefined ||
        dto.componentsChecklist !== undefined
      ) {
        throw new BadRequestException({
          code: 'package_fields_not_allowed',
          message: 'بيانات الدليل والجرد تُدخل داخل كل لعبة',
        });
      }

      const names = dto.packageGames.map((game) =>
        game.name.trim().toLowerCase(),
      );

      if (new Set(names).size !== 3) {
        throw new BadRequestException({
          code: 'duplicate_game_names',
          message: 'أسماء الألعاب الثلاث يجب أن تكون مختلفة',
        });
      }
    } else if (dto.packageGames) {
      throw new BadRequestException({
        code: 'strategy_has_no_games',
        message: 'اللعبة الاستراتيجية لا تحتوي ألعاباً فرعية',
      });
    }

    // التحقق من عدد اللاعبين
    if (dto.playersMin > dto.playersMax) {
      throw new BadRequestException({
        code: 'invalid_players_range',
        message: 'الحد الأدنى للاعبين أكبر من الأقصى',
      });
    }

    // التأكد من وجود التصنيف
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

    // التأكد من وجود الصور
    const uploadedPaths = [
      ...(dto.images ?? []),
      ...(dto.packageGames?.map((game) => game.imageUrl) ?? []),
    ];

    await this.uploads.assertExist(uploadedPaths);

    // إنشاء slug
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
    } else {
      const base = slugify(dto.name) || 'product';

      slug = base;
      let counter = 2;

      while (
        await this.prisma.product.findUnique({
          where: { slug },
          select: { id: true },
        })
      ) {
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
                create: dto.packageGames!.map((game, index) => ({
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
    } catch (error: any) {
      if (error?.code === 'P2002') {
        throw new ConflictException({
          code: 'slug_taken',
          message: 'المعرّف مستخدم مسبقاً',
        });
      }

      throw error;
    }
  }

  // ==========================================
  // 8. تعديل منتج
  // ==========================================

  async update(id: string, dto: UpdateProductDto) {
    const current = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!current) {
      throw new NotFoundException(NOT_FOUND);
    }

    // التحقق من نوع المنتج
    if (current.productType === 'package') {
      if (
        dto.rulesVideoUrl !== undefined ||
        dto.guideText !== undefined ||
        dto.componentsChecklist !== undefined
      ) {
        throw new BadRequestException({
          code: 'package_fields_not_allowed',
          message: 'بيانات الدليل والجرد تُدخل داخل كل لعبة',
        });
      }

      if (dto.packageGames) {
        const names = dto.packageGames.map((game) =>
          game.name.trim().toLowerCase(),
        );

        if (new Set(names).size !== 3) {
          throw new BadRequestException({
            code: 'duplicate_game_names',
            message: 'أسماء الألعاب الثلاث يجب أن تكون مختلفة',
          });
        }
      }
    } else if (dto.packageGames) {
      throw new BadRequestException({
        code: 'strategy_has_no_games',
        message: 'اللعبة الاستراتيجية لا تحتوي ألعاباً فرعية',
      });
    }

    // التحقق من عدد اللاعبين بعد التعديل
    const nextMin = dto.playersMin ?? current.playersMin;
    const nextMax = dto.playersMax ?? current.playersMax;

    if (nextMin > nextMax) {
      throw new BadRequestException({
        code: 'invalid_players_range',
        message: 'الحد الأدنى للاعبين أكبر من الأقصى',
      });
    }

    // التحقق من التصنيف الجديد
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

    // التأكد من عدم استخدام slug من منتج آخر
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

    // التأكد من وجود الصور
    const uploadedPaths = [
      ...(dto.images ?? []),
      ...(dto.packageGames?.map((game) => game.imageUrl) ?? []),
    ];

    await this.uploads.assertExist(uploadedPaths);

    const {
      totalQuantity,
      packageGames,
      ...rest
    } = dto;

    try {
      await this.prisma.$transaction(async (tx) => {

        // تعديل الكمية الإجمالية
        if (
          totalQuantity !== undefined && totalQuantity !== current.totalQuantity
        ) {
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

        // تعديل بيانات المنتج
        if (Object.keys(rest).length > 0) {
          await tx.product.update({
            where: { id },
            data: rest as Prisma.ProductUncheckedUpdateInput,
          });
        }

        // تعديل الألعاب الفرعية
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
    } catch (error: any) {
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

  // ==========================================
  // 9. حذف منتج (حذف ناعم)
  // ==========================================

  async remove(id: string) {

    // البحث عن طلبات نشطة تستخدم هذا المنتج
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

    // إيقاف المنتج بدلاً من حذفه نهائياً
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
}
