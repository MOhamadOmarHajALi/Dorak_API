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
        const productIds = dto.items.map(item => item.productId);
        const products = await this.prisma.product.findMany({
            where: {
                id: { in: productIds }
            }
        });
        const { lines, issues } = evaluateCart(dto.items, products);
        for (const line of lines) {
            if (line.product.availableQuantity <= 0) {
                issues.push({
                    productId: line.product.id,
                    code: 'out_of_stock'
                });
            }
        }
        const badIds = new Set(issues.map(issue => issue.productId));
        const validItems = lines.filter(line => !badIds.has(line.product.id));
        const rentSubtotal = validItems
            .filter(item => item.type === 'rent')
            .reduce((total, item) => total.add(item.lineTotal), new Prisma.Decimal(0))
            .toNumber();
        const buySubtotal = validItems
            .filter(item => item.type === 'buy')
            .reduce((total, item) => total.add(item.unitPrice), new Prisma.Decimal(0))
            .toNumber();
        const subtotal = rentSubtotal + buySubtotal;
        let deliveryFee = null;
        if (dto.governorate && validItems.length > 0) {
            deliveryFee = GOVERNORATES[dto.governorate].deliveryFee;
        }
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
};
CartService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], CartService);
export { CartService };
//# sourceMappingURL=cart.service.js.map