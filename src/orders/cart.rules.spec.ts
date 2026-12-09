import { Prisma } from '../generated/prisma/client.js';
import type { Product } from '../generated/prisma/client.js';
import { evaluateCart } from './cart.rules.js';

const D = (n: number | string) => new Prisma.Decimal(n);

const product = (over: Partial<Product> = {}): Product =>
  ({
    id: '11111111-1111-4111-8111-111111111111',
    productType: 'strategy_game',
    name: 'Catan',
    slug: 'catan',
    rentalPrice: D(10000),
    purchasePrice: D(80000),
    images: [],
    totalQuantity: 5,
    availableQuantity: 5,
    isActive: true,
    ...over,
  }) as unknown as Product;

describe('evaluateCart: مدة الإيجار', () => {
  it('الإيجار بدون rentalWeeks يُحسب أسبوعاً واحداً', () => {
    const p = product();
    const { lines, issues } = evaluateCart([{ productId: p.id, type: 'rent' }], [p]);

    expect(issues).toEqual([]);
    expect(lines[0].weeks).toBe(1);
    expect(lines[0].lineTotal.toNumber()).toBe(10000);
  });

  it('الإيجار أسبوعين يضاعف السعر ويُبقي سعر الأسبوع كما هو', () => {
    const p = product();
    const { lines } = evaluateCart([{ productId: p.id, type: 'rent', rentalWeeks: 2 }], [p]);

    expect(lines[0].weeks).toBe(2);
    expect(lines[0].unitPrice.toNumber()).toBe(10000);
    expect(lines[0].lineTotal.toNumber()).toBe(20000);
  });

  it('أربعة أسابيع', () => {
    const p = product();
    const { lines } = evaluateCart([{ productId: p.id, type: 'rent', rentalWeeks: 4 }], [p]);

    expect(lines[0].lineTotal.toNumber()).toBe(40000);
  });

  it('لا أخطاء تقريب مع الأسعار العشرية', () => {
    const p = product({ rentalPrice: D('12500.50') });
    const { lines } = evaluateCart([{ productId: p.id, type: 'rent', rentalWeeks: 3 }], [p]);

    expect(lines[0].lineTotal.toNumber()).toBe(37501.5);
  });

  it('الشراء يتجاهل rentalWeeks', () => {
    const p = product();
    const { lines } = evaluateCart([{ productId: p.id, type: 'buy', rentalWeeks: 3 }], [p]);

    expect(lines[0].weeks).toBe(1);
    expect(lines[0].lineTotal.toNumber()).toBe(80000);
  });
});

describe('evaluateCart: التحقق', () => {
  it('منتج غير موجود', () => {
    const { lines, issues } = evaluateCart(
      [{ productId: '22222222-2222-4222-8222-222222222222', type: 'rent' }],
      [],
    );
    expect(lines).toHaveLength(0);
    expect(issues[0].code).toBe('not_found');
  });

  it('منتج مكرر', () => {
    const p = product();
    const { lines, issues } = evaluateCart(
      [
        { productId: p.id, type: 'rent' },
        { productId: p.id, type: 'buy' },
      ],
      [p],
    );
    expect(lines).toHaveLength(1);
    expect(issues[0].code).toBe('duplicate_product');
  });

  it('منتج غير فعال', () => {
    const p = product({ isActive: false });
    const { issues } = evaluateCart([{ productId: p.id, type: 'rent' }], [p]);
    expect(issues[0].code).toBe('inactive');
  });

  it('الباقة لا تُشترى', () => {
    const p = product({ productType: 'package' });
    const { issues } = evaluateCart([{ productId: p.id, type: 'buy' }], [p]);
    expect(issues[0].code).toBe('package_buy_not_allowed');
  });
});