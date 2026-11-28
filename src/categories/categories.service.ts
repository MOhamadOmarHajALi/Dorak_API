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
    const where: Prisma.CategoryWhereInput = q.q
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
        // في المرحلة 2 (بعد إضافة Product) فعّل هذا السطر لعرض عدد المنتجات:
        // include: { _count: { select: { products: true } } },
      }),
      this.prisma.category.count({ where }),
    ]);
    return paginated(items, total, q);
  }

  async findOne(id: string) {
    const c = await this.prisma.category.findUnique({ where: { id } });
    if (!c) throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
    return c;
  }

  async create(dto: CreateCategoryDto) {
    await this.assertFree(dto.name, dto.slug);
    const slug = dto.slug ?? (await this.uniqueSlug(slugify(dto.name)));
    return this.prisma.category.create({ data: { name: dto.name, slug } });
  }

  async update(id: string, dto: UpdateCategoryDto) {
    if (dto.name === undefined && dto.slug === undefined) {
      throw new BadRequestException({ code: 'empty_update', message: 'لا توجد حقول للتعديل' });
    }
    await this.findOne(id);
    await this.assertFree(dto.name, dto.slug, id);
    // الـ slug لا يتغير تلقائياً مع الاسم، حفاظاً على ثبات الروابط
    return this.prisma.category.update({ where: { id }, data: { name: dto.name, slug: dto.slug } });
  }

  async remove(id: string) {
    try {
      await this.prisma.category.delete({ where: { id } });
    } catch (e: any) {
      if (e?.code === 'P2025') throw new NotFoundException({ code: 'category_not_found', message: 'التصنيف غير موجود' });
      if (e?.code === 'P2003') {
        throw new ConflictException({ code: 'category_in_use', message: 'لا يمكن حذف تصنيف مرتبط بمنتجات' });
      }
      throw e;
    }
  }

  // ------------------------------------------------------------ مساعدات
  private async assertFree(name?: string, slug?: string, excludeId?: string) {
    const or = [...(name ? [{ name }] : []), ...(slug ? [{ slug }] : [])];
    if (!or.length) return;

    const clash = await this.prisma.category.findFirst({
      where: { id: excludeId ? { not: excludeId } : undefined, OR: or },
      select: { name: true },
    });
    if (!clash) return;
    if (name && clash.name === name) {
      throw new ConflictException({ code: 'name_taken', message: 'اسم التصنيف مستخدم مسبقاً' });
    }
    throw new ConflictException({ code: 'slug_taken', message: 'المعرّف (slug) مستخدم مسبقاً' });
  }

  private async uniqueSlug(base: string) {
    const root = base || 'category';
    for (let i = 1; i <= 50; i++) {
      const candidate = i === 1 ? root : `${root}-${i}`;
      const exists = await this.prisma.category.findUnique({ where: { slug: candidate }, select: { id: true } });
      if (!exists) return candidate;
    }
    return `${root}-${Date.now().toString(36)}`;
  }
}