var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import * as openapi from "@nestjs/swagger";
import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Roles, CurrentUser } from '../auth/decorators.js';
import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { GOVERNORATES } from '../common/config/governorates.js';
import { CartService } from './cart.service.js';
import { CreateOrderDto, ListAdminOrdersQuery, ListMyOrdersQuery, PostRentalPurchaseDto, QuoteDto, UpdateOrderStatusDto, } from './dto/create-order.dto.js';
import { OrdersService } from './orders.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
let GovernoratesController = class GovernoratesController {
    list() {
        return Object.entries(GOVERNORATES).map(([key, g]) => ({ key, nameAr: g.nameAr, deliveryFee: g.deliveryFee, isActive: true }));
    }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GovernoratesController.prototype, "list", null);
GovernoratesController = __decorate([
    ApiBearerAuth(),
    Controller('governorates')
], GovernoratesController);
export { GovernoratesController };
let CartController = class CartController {
    cart;
    constructor(cart) {
        this.cart = cart;
    }
    quote(dto) { return this.cart.quote(dto); }
};
__decorate([
    Post('quote'),
    HttpCode(200),
    Throttle({ default: { limit: 60, ttl: 60_000 } }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QuoteDto]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "quote", null);
CartController = __decorate([
    ApiBearerAuth(),
    Controller('cart'),
    __metadata("design:paramtypes", [CartService])
], CartController);
export { CartController };
let OrdersController = class OrdersController {
    orders;
    constructor(orders) {
        this.orders = orders;
    }
    create(u, dto) { return this.orders.create(u.id, dto); }
    mine(u, q) { return this.orders.listMine(u.id, q); }
    one(u, id) { return this.orders.findMine(u.id, id); }
<<<<<<< HEAD
    purchaseOptions(u, id) {
        return this.orders.purchaseOptions(u.id, id);
    }
    postRentalPurchase(u, id, dto) {
        return this.orders.postRentalPurchase(u.id, id, dto);
    }
=======
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
};
__decorate([
    Post(),
    Throttle({ default: { limit: 5, ttl: 60_000 } }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, CurrentUser()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateOrderDto]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "create", null);
__decorate([
    Get('me'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, CurrentUser()),
    __param(1, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ListMyOrdersQuery]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "mine", null);
__decorate([
    Get('me/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "one", null);
<<<<<<< HEAD
__decorate([
    Get('me/:id/purchase-options'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "purchaseOptions", null);
__decorate([
    Post(':id/post-rental-purchase'),
    Throttle({ default: { limit: 5, ttl: 60_000 } }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, PostRentalPurchaseDto]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "postRentalPurchase", null);
=======
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
OrdersController = __decorate([
    ApiBearerAuth(),
    Controller('orders'),
    UseGuards(jwtAuthGuard.JwtAuthGuard),
    __metadata("design:paramtypes", [OrdersService])
], OrdersController);
export { OrdersController };
let AdminOrdersController = class AdminOrdersController {
    orders;
    constructor(orders) {
        this.orders = orders;
    }
    list(q) { return this.orders.listAdmin(q); }
    one(id) { return this.orders.findAdmin(id); }
    status(id, dto) {
        return this.orders.updateStatus(id, dto.status);
    }
<<<<<<< HEAD
=======
    purchaseOptions(u, id) {
        return this.orders.purchaseOptions(u.id, id);
    }
    postRentalPurchase(u, id, dto) {
        return this.orders.postRentalPurchase(u.id, id, dto);
    }
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ListAdminOrdersQuery]),
    __metadata("design:returntype", void 0)
], AdminOrdersController.prototype, "list", null);
__decorate([
    Get(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminOrdersController.prototype, "one", null);
__decorate([
    Patch(':id/status'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateOrderStatusDto]),
    __metadata("design:returntype", void 0)
], AdminOrdersController.prototype, "status", null);
<<<<<<< HEAD
=======
__decorate([
    Get('me/:id/purchase-options'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AdminOrdersController.prototype, "purchaseOptions", null);
__decorate([
    Post(':id/post-rental-purchase'),
    Throttle({ default: { limit: 5, ttl: 60_000 } }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, PostRentalPurchaseDto]),
    __metadata("design:returntype", void 0)
], AdminOrdersController.prototype, "postRentalPurchase", null);
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
AdminOrdersController = __decorate([
    ApiBearerAuth(),
    Controller('admin/orders'),
    UseGuards(jwtAuthGuard.JwtAuthGuard, RolesGuard),
    Roles('admin'),
    __metadata("design:paramtypes", [OrdersService])
], AdminOrdersController);
export { AdminOrdersController };
//# sourceMappingURL=orders.controller.js.map