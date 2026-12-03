export function evaluateCart(items, products) {
    const byId = new Map(products.map((p) => [p.id, p]));
    const seen = new Set();
    const lines = [];
    const issues = [];
    for (const it of items) {
        if (seen.has(it.productId)) {
            issues.push({ productId: it.productId, code: 'duplicate_product' });
            continue;
        }
        seen.add(it.productId);
        const p = byId.get(it.productId);
        if (!p)
            issues.push({ productId: it.productId, code: 'not_found' });
        else if (!p.isActive)
            issues.push({ productId: p.id, code: 'inactive' });
        else if (p.productType === 'package' && it.type === 'buy')
            issues.push({ productId: p.id, code: 'package_buy_not_allowed' });
        else
            lines.push({ product: p, type: it.type, unitPrice: it.type === 'rent' ? p.rentalPrice : p.purchasePrice });
    }
    return { lines, issues };
}
//# sourceMappingURL=cart.rules.js.map