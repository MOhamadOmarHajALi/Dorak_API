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
import { Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Query, UseGuards } from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/decorators.js';
import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { ListUsersQuery } from './dto/users.dto.js';
import { UsersService } from './users.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
let AdminUsersController = class AdminUsersController {
    users;
    constructor(users) {
        this.users = users;
    }
    list(q) { return this.users.list(q); }
    history(id) { return this.users.history(id); }
    async remove(id, actor) {
        await this.users.remove(id, actor.id);
    }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ListUsersQuery]),
    __metadata("design:returntype", void 0)
], AdminUsersController.prototype, "list", null);
__decorate([
    Get(':id/history'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminUsersController.prototype, "history", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "remove", null);
AdminUsersController = __decorate([
    ApiBearerAuth(),
    Controller('admin/users'),
    UseGuards(jwtAuthGuard.JwtAuthGuard, RolesGuard),
    Roles('admin'),
    __metadata("design:paramtypes", [UsersService])
], AdminUsersController);
export { AdminUsersController };
//# sourceMappingURL=users.controller.js.map