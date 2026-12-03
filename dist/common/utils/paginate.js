export const toSkipTake = (p) => ({
    skip: (p.page - 1) * p.limit,
    take: p.limit,
});
export const paginated = (items, total, p) => ({
    items,
    total,
    page: p.page,
    limit: p.limit,
    totalPages: Math.max(1, Math.ceil(total / p.limit)),
});
//# sourceMappingURL=paginate.js.map