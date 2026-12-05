import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { slugify } from '../common/utils/slugify.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCategoryDto, ListCategoriesQuery, UpdateCategoryDto } from './dto/create-category.dto.js';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  /** عام: لفلاتر الكتالوج */
  listPublic() {
    return this.prisma.category.findMany({
      orderBy: { name: 'asc' },
      select: { id: true, name: true, slug: true },
    });
  }

  async listAdmin(q: ListCategoriesQuery) {
    const search = q.q?.trim();
    const where: Prisma.CategoryWhereInput = search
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

  async findOne(id: string) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) {
      throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
    }
    return category;
  }

  async create(dto: CreateCategoryDto) {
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

  async update(id: string, dto: UpdateCategoryDto) {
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

  async remove(id: string) {
    try {
      await this.prisma.category.delete({ where: { id } });
    } catch (e: any) {
      if (e?.code === 'P2025') {
        throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
      }
      if (e?.code === 'P2003') {
        throw new ConflictException({ code: 'category_in_use', message: 'لا يمكن حذف تصنيف مرتبط بمنتجات' });
      }
      throw e;
    }
  }
}