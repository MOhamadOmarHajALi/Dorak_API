import { GOVERNORATES } from '../common/config/governorates.js';
import { Prisma } from '../generated/prisma/client.js';
import type { Product } from '../generated/prisma/client.js';
import { CartService } from './cart.service.js';

const D = (n: number | string) => new Prisma.Decimal(n);

const product = (id: string, over: Partial<Product> = {}): Product =>
  ({
    id,
    productType: 'strategy_game',
    name: `Game ${id[0]}`,
    slug: `game-${id[0]}`,
    rentalPrice: D(10000),
    purchasePrice: D(80000),
    images: [],
    totalQuantity: 5,
    availableQuantity: 5,
    isActive: true,
    ...over,
  }) as unknown as Product;

const A = 'a1111111-1111-4111-8111-111111111111';
const B = 'b2222222-2222-4222-8222-222222222222';

const gov = Object.keys(GOVERNORATES)[0] as keyof typeof GOVERNORATES;
const fee = GOVERNORATES[gov].deliveryFee;

describe('CartService.quote: مدة الإيجار', () => {
  const prisma = { product: { findMany: vi.fn() } };
  const service = new CartService(prisma as never);

  beforeEach(() => prisma.product.findMany.mockReset());

  it('إيجار أسبوعين: المجموع = سعر الأسبوع × 2', async () => {
    prisma.product.findMany.mockResolvedValue([product(A)]);

    const r = await service.quote({
      items: [{ productId: A, type: 'rent', rentalWeeks: 2 }],
      governorate: gov,
    });

    expect(r.rentSubtotal).toBe(20000);
    expect(r.buySubtotal).toBe(0);
    expect(r.subtotal).toBe(20000);
    expect(r.deliveryFee).toBe(fee);
    expect(r.grandTotal).toBe(20000 + fee);
    expect(r.items[0].rentalWeeks).toBe(2);
    expect(r.items[0].lineTotal).toBe(20000);
    expect(r.canCheckout).toBe(true);
  });

  it('سلة مختلطة: إيجار 3 أسابيع + شراء', async () => {
    prisma.product.findMany.mockResolvedValue([product(A), product(B)]);

    const r = await service.quote({
      items: [
        { productId: A, type: 'rent', rentalWeeks: 3 },
        { productId: B, type: 'buy' },
      ],
      governorate: gov,
    });

    expect(r.rentSubtotal).toBe(30000);
    expect(r.buySubtotal).toBe(80000);
    expect(r.subtotal).toBe(110000);
    expect(r.grandTotal).toBe(110000 + fee);
  });

  it('بدون محافظة لا يوجد رسوم توصيل ولا مجموع نهائي', async () => {
    prisma.product.findMany.mockResolvedValue([product(A)]);

    const r = await service.quote({
      items: [{ productId: A, type: 'rent', rentalWeeks: 2 }],
    });

    expect(r.subtotal).toBe(20000);
    expect(r.deliveryFee).toBeNull();
    expect(r.grandTotal).toBeNull();
  });

  it('المنتج غير المتوفر لا يدخل في المجموع', async () => {
    prisma.product.findMany.mockResolvedValue([product(A, { availableQuantity: 0 })]);

    const r = await service.quote({
      items: [{ productId: A, type: 'rent', rentalWeeks: 2 }],
      governorate: gov,
    });

    expect(r.subtotal).toBe(0);
    expect(r.issues[0].code).toBe('out_of_stock');
    expect(r.canCheckout).toBe(false);
  });
});