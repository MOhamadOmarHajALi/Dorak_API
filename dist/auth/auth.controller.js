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
import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Post, Req, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { clientMeta } from '../common/http/client-meta.js';
import { ChangePasswordDto, LoginDto, RefreshDto, RegisterDto } from './dto/auth.dto.js';
import { AuthService } from './auth.service.js';
import { CurrentUser } from './decorators.js';
import * as jwtAuthGuard from './jwt-auth.guard.js';
import { SessionService } from './session.service.js';
const limit = (n) => Throttle({ default: { limit: n, ttl: 60_000 } });
let AuthController = class AuthController {
    auth;
    sessions;
    constructor(auth, sessions) {
        this.auth = auth;
        this.sessions = sessions;
    }
    register(dto, req) {
        return this.auth.register(dto, clientMeta(req));
    }
    login(dto, req) {
        return this.auth.login(dto.identifier, dto.password, clientMeta(req));
    }
    refresh(dto, req) {
        return this.sessions.refresh(dto.refreshToken, clientMeta(req));
    }
    async logout(u) {
        await this.sessions.revoke(u.sessionId, 'logout');
    }
    async logoutAll(u) {
        await this.sessions.revokeAll(u.id, 'logout_all');
    }
    me(u) {
        return this.auth.me(u.id);
    }
    async changePassword(u, dto) {
        await this.auth.changePassword(u.id, u.sessionId, dto.currentPassword, dto.newPassword);
    }
    list(u) {
        return this.sessions.list(u.id, u.sessionId);
    }
    async revoke(u, id) {
        await this.sessions.revokeOwned(u.id, id, 'logout');
    }
};
__decorate([
    Post('register'),
    limit(5),
    openapi.ApiResponse({ status: 201 }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RegisterDto, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "register", null);
__decorate([
    Post('login'),
    HttpCode(200),
    limit(5),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
__decorate([
    Post('refresh'),
    HttpCode(200),
    limit(20),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RefreshDto, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "refresh", null);
__decorate([
    Post('logout'),
    HttpCode(204),
    UseGuards(jwtAuthGuard.JwtAuthGuard),
    openapi.ApiResponse({ status: 204 }),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    Post('logout-all'),
    HttpCode(204),
    UseGuards(jwtAuthGuard.JwtAuthGuard),
    openapi.ApiResponse({ status: 204 }),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logoutAll", null);
__decorate([
    Get('me'),
    UseGuards(jwtAuthGuard.JwtAuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "me", null);
__decorate([
    Post('change-password'),
    HttpCode(204),
    UseGuards(jwtAuthGuard.JwtAuthGuard),
    limit(5),
    openapi.ApiResponse({ status: 204 }),
    __param(0, CurrentUser()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, ChangePasswordDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changePassword", null);
__decorate([
    Get('sessions'),
    UseGuards(jwtAuthGuard.JwtAuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "list", null);
__decorate([
    Delete('sessions/:id'),
    HttpCode(204),
    UseGuards(jwtAuthGuard.JwtAuthGuard),
    openapi.ApiResponse({ status: 204 }),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "revoke", null);
AuthController = __decorate([
    Controller('auth'),
    __metadata("design:paramtypes", [AuthService, SessionService])
], AuthController);
export { AuthController };
let AdminAuthController = class AdminAuthController {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    login(dto, req) {
        return this.auth.login(dto.identifier, dto.password, clientMeta(req), 'admin');
    }
};
__decorate([
    Post('login'),
    HttpCode(200),
    limit(5),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Body()),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto, Object]),
    __metadata("design:returntype", void 0)
], AdminAuthController.prototype, "login", null);
AdminAuthController = __decorate([
    Controller('admin/auth'),
    __metadata("design:paramtypes", [AuthService])
], AdminAuthController);
export { AdminAuthController };
//# sourceMappingURL=auth.controller.js.map