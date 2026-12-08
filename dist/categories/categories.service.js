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
let CategoriesService = class CategoriesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    listPublic() {
        return this.prisma.category.findMany({
            orderBy: { name: 'asc' },
            select: { id: true, name: true, slug: true },
        });
    }
    async listAdmin(q) {
        const search = q.q?.trim();
        const where = search
            ? {
                OR: [
                    { name: { contains: search, mode: 'insensitive' } },
                    { slug: { contains: search, mode: 'insensitive' } },
                ],
            }
            : {};
        const [items, total] = await this.prisma.$transaction([
            this.prisma.category.findMany({
                where,
                ...toSkipTake(q),
                orderBy: { createdAt: 'desc' },
                include: { _count: { select: { products: true } } },
            }),
            this.prisma.category.count({ where }),
        ]);
        return paginated(items, total, q);
    }
    async findOne(id) {
        const category = await this.prisma.category.findUnique({ where: { id } });
        if (!category) {
            throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
        }
        return category;
    }
    async create(dto) {
        if (dto.name) {
            const nameExists = await this.prisma.category.findFirst({
                where: { name: dto.name },
                select: { id: true },
            });
            if (nameExists) {
                throw new ConflictException({ code: 'name_taken', message: 'اسم التصنيف مستخدم مسبقاً' });
            }
        }
        if (dto.slug) {
            const slugExists = await this.prisma.category.findFirst({
                where: { slug: dto.slug },
                select: { id: true },
            });
            if (slugExists) {
                throw new ConflictException({ code: 'slug_taken', message: 'المعرّف (slug) مستخدم مسبقاً' });
            }
        }
        const base = slugify(dto.name) || 'category';
        let slug = dto.slug ?? base;
        let counter = 2;
        if (!dto.slug) {
            while (await this.prisma.category.findUnique({ where: { slug }, select: { id: true } })) {
                slug = `${base}-${counter++}`;
            }
        }
        return this.prisma.category.create({
            data: { name: dto.name, slug },
        });
    }
    async update(id, dto) {
        if (dto.name === undefined && dto.slug === undefined) {
            throw new BadRequestException({ code: 'empty_update', message: 'لا توجد حقول للتعديل' });
        }
        const category = await this.prisma.category.findUnique({ where: { id } });
        if (!category) {
            throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
        }
        if (dto.name) {
            const nameExists = await this.prisma.category.findFirst({
                where: { id: { not: id }, name: dto.name },
                select: { id: true },
            });
            if (nameExists) {
                throw new ConflictException({ code: 'name_taken', message: 'اسم التصنيف مستخدم مسبقاً' });
            }
        }
        if (dto.slug) {
            const slugExists = await this.prisma.category.findFirst({
                where: { id: { not: id }, slug: dto.slug },
                select: { id: true },
            });
            if (slugExists) {
                throw new ConflictException({ code: 'slug_taken', message: 'المعرّف (slug) مستخدم مسبقاً' });
            }
        }
        return this.prisma.category.update({
            where: { id },
            data: {
                ...(dto.name !== undefined && { name: dto.name }),
                ...(dto.slug !== undefined && { slug: dto.slug }),
            },
        });
    }
    async remove(id) {
        try {
            await this.prisma.category.delete({ where: { id } });
        }
        catch (e) {
            if (e?.code === 'P2025') {
                throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
            }
            if (e?.code === 'P2003') {
                throw new ConflictException({ code: 'category_in_use', message: 'لا يمكن حذف تصنيف مرتبط بمنتجات' });
            }
            throw e;
        }
    }
};
CategoriesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], CategoriesService);
export { CategoriesService };
//# sourceMappingURL=categories.service.js.map