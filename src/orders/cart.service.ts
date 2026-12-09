
import { Injectable } from '@nestjs/common';
import { GOVERNORATES } from '../common/config/governorates.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { evaluateCart } from './cart.rules.js';
import { QuoteDto } from './dto/create-order.dto.js';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  async quote(dto: QuoteDto) {

    // 1. جلب المنتجات من قاعدة البيانات
    const productIds = dto.items.map(item => item.productId);

    const products = await this.prisma.product.findMany({
      where: {
        id: { in: productIds }
      }
    });

    // 2. التحقق من المنتجات
    const { lines, issues } = evaluateCart(dto.items, products);

    // 3. التحقق من توفر المخزون
    for (const line of lines) {
      if (line.product.availableQuantity <= 0) {
        issues.push({
          productId: line.product.id,
          code: 'out_of_stock'
        });
      }
    }

    // 4. استبعاد المنتجات التي تحتوي على أخطاء
    const badIds = new Set(
      issues.map(issue => issue.productId)
    );

    const validItems = lines.filter(
      line => !badIds.has(line.product.id)
    );

    // 5. حساب مجموع الإيجار
    const rentSubtotal = validItems
      .filter(item => item.type === 'rent')
      .reduce(
        (total, item) => total.add(item.lineTotal),
        new Prisma.Decimal(0)
      )
      .toNumber();

    // 6. حساب مجموع الشراء
    const buySubtotal = validItems
      .filter(item => item.type === 'buy')
      .reduce(
        (total, item) => total.add(item.unitPrice),
        new Prisma.Decimal(0)
      )
      .toNumber();

    // 7. حساب المجموع
    const subtotal = rentSubtotal + buySubtotal;

    // 8. حساب رسوم التوصيل
    let deliveryFee = null;

    if (dto.governorate && validItems.length > 0) {
      deliveryFee = GOVERNORATES[dto.governorate].deliveryFee;
    }

       // 9. تجهيز المنتجات للواجهة الأمامية
    const items = validItems.map(line => ({
      productId: line.product.id,
      slug: line.product.slug,
      title: line.product.name,
      productType: line.product.productType,
      type: line.type,
      unitPrice: line.unitPrice.toNumber(),
      rentalWeeks: line.weeks,
      lineTotal: line.lineTotal.toNumber(),
      cover: Array.isArray(line.product.images)
        ? (line.product.images[0] ?? null)
        : null,
    }));

    // 10. إرجاع النتيجة
    return {
      items,
      issues,
      rentSubtotal,
      buySubtotal,
      subtotal,
      deliveryFee,

      grandTotal: deliveryFee === null
        ? null
        : subtotal + deliveryFee,

      canCheckout: issues.length === 0 && validItems.length > 0
    };
  }
}
