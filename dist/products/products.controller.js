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
import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Roles } from '../auth/decorators.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { CreateProductDto, ListAdminProductsQuery, ListProductsQuery, UpdateProductDto } from './dto/products.dto.js';
import { ProductsService } from './products.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
let PublicProductsController = class PublicProductsController {
    products;
    constructor(products) {
        this.products = products;
    }
    list(q) { return this.products.listPublic(q); }
    alternatives(id) { return this.products.alternatives(id); }
    detail(slug) { return this.products.detailPublic(slug); }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ListProductsQuery]),
    __metadata("design:returntype", void 0)
], PublicProductsController.prototype, "list", null);
__decorate([
    Get(':id/alternatives'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PublicProductsController.prototype, "alternatives", null);
__decorate([
    Get(':slug'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PublicProductsController.prototype, "detail", null);
PublicProductsController = __decorate([
    Controller('products'),
    __metadata("design:paramtypes", [ProductsService])
], PublicProductsController);
export { PublicProductsController };
let BoxController = class BoxController {
    products;
    constructor(products) {
        this.products = products;
    }
    box(slug) { return this.products.box(slug); }
};
__decorate([
    Get(':slug'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, Param('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BoxController.prototype, "box", null);
BoxController = __decorate([
    Controller('box'),
    __metadata("design:paramtypes", [ProductsService])
], BoxController);
export { BoxController };
let AdminProductsController = class AdminProductsController {
    products;
    constructor(products) {
        this.products = products;
    }
    list(q) { return this.products.listAdmin(q); }
    one(id) { return this.products.findAdmin(id); }
    create(dto) { return this.products.create(dto); }
    update(id, dto) {
        return this.products.update(id, dto);
    }
    async remove(id) { await this.products.remove(id); }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ListAdminProductsQuery]),
    __metadata("design:returntype", void 0)
], AdminProductsController.prototype, "list", null);
__decorate([
    Get(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminProductsController.prototype, "one", null);
__decorate([
    Post(),
    openapi.ApiResponse({ status: 201 }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateProductDto]),
    __metadata("design:returntype", void 0)
], AdminProductsController.prototype, "create", null);
__decorate([
    Patch(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateProductDto]),
    __metadata("design:returntype", void 0)
], AdminProductsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AdminProductsController.prototype, "remove", null);
AdminProductsController = __decorate([
    ApiBearerAuth(),
    Controller('admin/products'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles('admin'),
    __metadata("design:paramtypes", [ProductsService])
], AdminProductsController);
export { AdminProductsController };
//# sourceMappingURL=products.controller.js.map