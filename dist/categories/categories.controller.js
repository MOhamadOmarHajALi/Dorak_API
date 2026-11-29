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
import { CreateCategoryDto, ListCategoriesQuery, UpdateCategoryDto } from './dto/create-category.dto.js';
import { CategoriesService } from './categories.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
let PublicCategoriesController = class PublicCategoriesController {
    categories;
    constructor(categories) {
        this.categories = categories;
    }
    list() { return this.categories.listPublic(); }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PublicCategoriesController.prototype, "list", null);
PublicCategoriesController = __decorate([
    Controller('categories'),
    __metadata("design:paramtypes", [CategoriesService])
], PublicCategoriesController);
export { PublicCategoriesController };
let AdminCategoriesController = class AdminCategoriesController {
    categories;
    constructor(categories) {
        this.categories = categories;
    }
    list(q) { return this.categories.listAdmin(q); }
    one(id) { return this.categories.findOne(id); }
    create(dto) { return this.categories.create(dto); }
    update(id, dto) {
        return this.categories.update(id, dto);
    }
    async remove(id) { await this.categories.remove(id); }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ListCategoriesQuery]),
    __metadata("design:returntype", void 0)
], AdminCategoriesController.prototype, "list", null);
__decorate([
    Get(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminCategoriesController.prototype, "one", null);
__decorate([
    Post(),
    openapi.ApiResponse({ status: 201 }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateCategoryDto]),
    __metadata("design:returntype", void 0)
], AdminCategoriesController.prototype, "create", null);
__decorate([
    Patch(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateCategoryDto]),
    __metadata("design:returntype", void 0)
], AdminCategoriesController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AdminCategoriesController.prototype, "remove", null);
AdminCategoriesController = __decorate([
    ApiBearerAuth(),
    Controller('admin/categories'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles('admin'),
    __metadata("design:paramtypes", [CategoriesService])
], AdminCategoriesController);
export { AdminCategoriesController };
//# sourceMappingURL=categories.controller.js.map