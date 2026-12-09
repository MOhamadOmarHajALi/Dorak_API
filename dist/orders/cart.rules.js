export function evaluateCart(items, products) {
    const lines = [];
    const issues = [];
    for (const item of items) {
        const product = products.find(p => p.id === item.productId);
        if (!product) {
            issues.push({
                productId: item.productId,
                code: 'not_found',
            });
            continue;
        }
        if (lines.some(line => line.product.id === product.id)) {
            issues.push({
                productId: product.id,
                code: 'duplicate_product',
            });
            continue;
        }
        if (!product.isActive) {
            issues.push({
                productId: product.id,
                code: 'inactive',
            });
            continue;
        }
        if (product.productType === 'package' && item.type === 'buy') {
            issues.push({
                productId: product.id,
                code: 'package_buy_not_allowed',
            });
            continue;
        }
        const price = item.type === 'rent'
            ? product.rentalPrice
            : product.purchasePrice;
        const weeks = item.type === 'rent' ? (item.rentalWeeks ?? 1) : 1;
        lines.push({
            product,
            type: item.type,
            unitPrice: price,
            weeks,
            lineTotal: price.mul(weeks),
        });
    }
    return { lines, issues };
}
//# sourceMappingURL=cart.rules.js.map