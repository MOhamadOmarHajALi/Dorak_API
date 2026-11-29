var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { GOVERNORATES } from '../common/config/governorates.js';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { evaluateCart } from './cart.rules.js';
let CartService = class CartService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async quote(dto) {
        const products = await this.prisma.product.findMany({ where: { id: { in: dto.items.map((i) => i.productId) } } });
        const { lines, issues } = evaluateCart(dto.items, products);
        for (const l of lines) {
            if (l.product.availableQuantity <= 0)
                issues.push({ productId: l.product.id, code: 'out_of_stock' });
        }
        const bad = new Set(issues.map((i) => i.productId));
        const valid = lines.filter((l) => !bad.has(l.product.id));
        const sum = (type) => valid.filter((l) => l.type === type).reduce((s, l) => s.add(l.unitPrice), new Prisma.Decimal(0)).toNumber();
        const rentSubtotal = sum('rent');
        const buySubtotal = sum('buy');
        const subtotal = rentSubtotal + buySubtotal;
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
};
CartService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], CartService);
export { CartService };
//# sourceMappingURL=cart.service.js.map