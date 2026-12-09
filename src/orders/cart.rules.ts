
import { Prisma } from '../generated/prisma/client.js';
import type { OrderType, Product } from '../generated/prisma/client.js';

// شكل المنتج المقبول في السلة
export interface CartLine {
  lineTotal: any;
  weeks:number;
  product: Product;
  type: OrderType;
  unitPrice: Prisma.Decimal;
}

// شكل الخطأ
export interface CartIssue {
  productId: string;
  code:
    | 'not_found'
    | 'inactive'
    | 'package_buy_not_allowed'
    | 'duplicate_product'
    | 'out_of_stock';
}

// فحص السلة
export function evaluateCart(
  items: { productId: string; type: OrderType; rentalWeeks?: number}[],
  products: Product[],
) {
  const lines: CartLine[] = [];
  const issues: CartIssue[] = [];

  for (const item of items) {

    // البحث عن المنتج
    const product = products.find(
      p => p.id === item.productId,
    );

    // المنتج غير موجود
    if (!product) {
      issues.push({
        productId: item.productId,
        code: 'not_found',
      });
      continue;
    }

    // المنتج مكرر
    if (lines.some(line => line.product.id === product.id)) {
      issues.push({
        productId: product.id,
        code: 'duplicate_product',
      });
      continue;
    }

    // المنتج غير فعال
    if (!product.isActive) {
      issues.push({
        productId: product.id,
        code: 'inactive',
      });
      continue;
    }

    // منع شراء الباقة
    if (product.productType === 'package' && item.type === 'buy') {
      issues.push({
        productId: product.id,
        code: 'package_buy_not_allowed',
      });
      continue;
    }

    // تحديد السعر
    const price = item.type === 'rent'
      ? product.rentalPrice
      : product.purchasePrice;

    // إضافة المنتج للسلة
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
