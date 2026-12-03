export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const toSkipTake = (p: { page: number; limit: number }) => ({
  skip: (p.page - 1) * p.limit,
  take: p.limit,
});

export const paginated = <T>(items: T[], total: number, p: { page: number; limit: number }): Paginated<T> => ({
  items,
  total,
  page: p.page,
  limit: p.limit,
  totalPages: Math.max(1, Math.ceil(total / p.limit)),
});

// الاستخدام لاحقاً:
// const [items, total] = await this.prisma.$transaction([
//   this.prisma.category.findMany({ ...toSkipTake(q), orderBy: { createdAt: 'desc' } }),
//   this.prisma.category.count(),
// ]);
// return paginated(items, total, q);