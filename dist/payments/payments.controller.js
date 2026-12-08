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
import { Body, Controller, Headers, HttpCode, Param, ParseUUIDPipe, Patch, Post, UseGuards, } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import { CurrentUser, Roles } from '../auth/decorators.js';
import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { PaymentsService } from './payments.service.js';
let PaymentsController = class PaymentsController {
    payments;
    constructor(payments) {
        this.payments = payments;
    }
    checkout(u, orderId) {
        return this.payments.checkout(u.id, orderId);
    }
    webhook(auth, body) {
        return this.payments.handleWebhook(auth, body);
    }
};
__decorate([
    Post('orders/:orderId/checkout'),
    HttpCode(200),
    UseGuards(jwtAuthGuard.JwtAuthGuard),
    Throttle({ default: { limit: 5, ttl: 60_000 } }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, CurrentUser()),
    __param(1, Param('orderId', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], PaymentsController.prototype, "checkout", null);
__decorate([
    Post('webhook'),
    HttpCode(200),
    SkipThrottle(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Headers('authorization')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], PaymentsController.prototype, "webhook", null);
PaymentsController = __decorate([
    ApiBearerAuth(),
    Controller('payments'),
    __metadata("design:paramtypes", [PaymentsService])
], PaymentsController);
export { PaymentsController };
let AdminPaymentsController = class AdminPaymentsController {
    payments;
    constructor(payments) {
        this.payments = payments;
    }
    collected(u, id) {
        return this.payments.markCodCollected(id, u.id);
    }
};
__decorate([
    Patch(':id/cod-collected'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, CurrentUser()),
    __param(1, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AdminPaymentsController.prototype, "collected", null);
AdminPaymentsController = __decorate([
    ApiBearerAuth(),
    Controller('admin/orders'),
    UseGuards(jwtAuthGuard.JwtAuthGuard, RolesGuard),
    Roles('admin'),
    __metadata("design:paramtypes", [PaymentsService])
], AdminPaymentsController);
export { AdminPaymentsController };
//# sourceMappingURL=payments.controller.js.map