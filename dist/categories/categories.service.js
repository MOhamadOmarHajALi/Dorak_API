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
        const where = q.q
            ? {
                OR: [
                    { name: { contains: q.q, mode: 'insensitive' } },
                    { slug: { contains: q.q, mode: 'insensitive' } },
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
        const c = await this.prisma.category.findUnique({ where: { id } });
        if (!c)
            throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
        return c;
    }
    async create(dto) {
        await this.assertFree(dto.name, dto.slug);
        const slug = dto.slug ?? (await this.uniqueSlug(slugify(dto.name)));
        return this.prisma.category.create({ data: { name: dto.name, slug } });
    }
    async update(id, dto) {
        if (dto.name === undefined && dto.slug === undefined) {
            throw new BadRequestException({ code: 'empty_update', message: 'لا توجد حقول للتعديل' });
        }
        await this.findOne(id);
        await this.assertFree(dto.name, dto.slug, id);
        return this.prisma.category.update({ where: { id }, data: { name: dto.name, slug: dto.slug } });
    }
    async remove(id) {
        try {
            await this.prisma.category.delete({ where: { id } });
        }
        catch (e) {
            if (e?.code === 'P2025')
                throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
            if (e?.code === 'P2003') {
                throw new ConflictException({ code: 'category_in_use', message: 'لا يمكن حذف تصنيف مرتبط بمنتجات' });
            }
            throw e;
        }
    }
    async assertFree(name, slug, excludeId) {
        const or = [...(name ? [{ name }] : []), ...(slug ? [{ slug }] : [])];
        if (!or.length)
            return;
        const clash = await this.prisma.category.findFirst({
            where: { id: excludeId ? { not: excludeId } : undefined, OR: or },
            select: { name: true },
        });
        if (!clash)
            return;
        if (name && clash.name === name) {
            throw new ConflictException({ code: 'name_taken', message: 'اسم التصنيف مستخدم مسبقاً' });
        }
        throw new ConflictException({ code: 'slug_taken', message: 'المعرّف (slug) مستخدم مسبقاً' });
    }
    async uniqueSlug(base) {
        const root = base || 'category';
        for (let i = 1; i <= 50; i++) {
            const candidate = i === 1 ? root : `${root}-${i}`;
            const exists = await this.prisma.category.findUnique({ where: { slug: candidate }, select: { id: true } });
            if (!exists)
                return candidate;
        }
        return `${root}-${Date.now().toString(36)}`;
    }
};
CategoriesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], CategoriesService);
export { CategoriesService };
//# sourceMappingURL=categories.service.js.map