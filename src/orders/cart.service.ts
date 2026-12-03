import { Injectable } from '@nestjs/common';
import { GOVERNORATES } from '../common/config/governorates.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { evaluateCart } from './cart.rules.js';
import { QuoteDto } from './dto/create-order.dto.js';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  /** تسعير وتحقق فقط: لا يحجز مخزوناً. تعتمد عليه الـ Drawer وC-04 */
  async quote(dto: QuoteDto) {
    const products = await this.prisma.product.findMany({ where: { id: { in: dto.items.map((i) => i.productId) } } });
    const { lines, issues } = evaluateCart(dto.items, products);

    for (const l of lines) {
      if (l.product.availableQuantity <= 0) issues.push({ productId: l.product.id, code: 'out_of_stock' });
    }
    const bad = new Set(issues.map((i) => i.productId));
    const valid = lines.filter((l) => !bad.has(l.product.id));

    const sum = (type: 'rent' | 'buy') =>
      valid.filter((l) => l.type === type).reduce((s, l) => s.add(l.unitPrice), new Prisma.Decimal(0)).toNumber();
    const rentSubtotal = sum('rent');
    const buySubtotal = sum('buy');
    const subtotal = rentSubtotal + buySubtotal;
    // رسم توصيل واحد حتى لو انقسم الطلب إلى إيجار وشراء
    const deliveryFee = dto.governorate && valid.length ? GOVERNORATES[dto.governorate].deliveryFee : null;

    return {
      items: valid.map((l) => ({
        productId: l.product.id, slug: l.product.slug, title: l.product.name, productType: l.product.productType,
        type: l.type, unitPrice: l.unitPrice.toNumber(),
        cover: Array.isArray(l.product.images) ? (l.product.images[0] ?? null) : null,
      })),
      issues,
      rentSubtotal, buySubtotal, subtotal, deliveryFee,
      grandTotal: deliveryFee === null ? null : subtotal + deliveryFee,
      canCheckout: issues.length === 0 && valid.length > 0,
    };
  }
}