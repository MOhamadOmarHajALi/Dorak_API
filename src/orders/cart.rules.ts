import { Prisma } from '../generated/prisma/client.js';
import type { OrderType, Product } from '../generated/prisma/client.js';

export interface CartLine { product: Product; type: OrderType; unitPrice: Prisma.Decimal }
export interface CartIssue {
  productId: string;
  code: 'not_found' | 'inactive' | 'package_buy_not_allowed' | 'duplicate_product' | 'out_of_stock';
}

export function evaluateCart(items: { productId: string; type: OrderType }[], products: Product[]) {
  const byId = new Map(products.map((p) => [p.id, p]));
  const seen = new Set<string>();
  const lines: CartLine[] = [];
  const issues: CartIssue[] = [];

  for (const it of items) {
    if (seen.has(it.productId)) { issues.push({ productId: it.productId, code: 'duplicate_product' }); continue; }
    seen.add(it.productId);

    const p = byId.get(it.productId);
    if (!p) issues.push({ productId: it.productId, code: 'not_found' });
    else if (!p.isActive) issues.push({ productId: p.id, code: 'inactive' });
    // الباقة تُستأجر فقط من الكتالوج، والشراء يكون بعد التجربة
    else if (p.productType === 'package' && it.type === 'buy') issues.push({ productId: p.id, code: 'package_buy_not_allowed' });
    else lines.push({ product: p, type: it.type, unitPrice: it.type === 'rent' ? p.rentalPrice : p.purchasePrice });
  }
  return { lines, issues };
}