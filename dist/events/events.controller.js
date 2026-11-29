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
import { Throttle } from '@nestjs/throttler';
import { Roles } from '../auth/decorators.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { CreateEventRequestDto, ListEventRequestsQuery, UpdateEventRequestDto } from './dto/events.dto.js';
import { EventsService } from './events.service.js';
let PublicEventsController = class PublicEventsController {
    events;
    constructor(events) {
        this.events = events;
    }
    create(dto) { return this.events.create(dto); }
};
__decorate([
    Post(),
    Throttle({ default: { limit: 3, ttl: 60_000 } }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateEventRequestDto]),
    __metadata("design:returntype", void 0)
], PublicEventsController.prototype, "create", null);
PublicEventsController = __decorate([
    Controller('event-requests'),
    __metadata("design:paramtypes", [EventsService])
], PublicEventsController);
export { PublicEventsController };
let AdminEventsController = class AdminEventsController {
    events;
    constructor(events) {
        this.events = events;
    }
    list(q) { return this.events.listAdmin(q); }
    one(id) { return this.events.findAdmin(id); }
    update(id, dto) {
        return this.events.update(id, dto);
    }
    async remove(id) { await this.events.remove(id); }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ListEventRequestsQuery]),
    __metadata("design:returntype", void 0)
], AdminEventsController.prototype, "list", null);
__decorate([
    Get(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminEventsController.prototype, "one", null);
__decorate([
    Patch(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateEventRequestDto]),
    __metadata("design:returntype", void 0)
], AdminEventsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AdminEventsController.prototype, "remove", null);
AdminEventsController = __decorate([
    Controller('admin/event-requests'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles('admin'),
    __metadata("design:paramtypes", [EventsService])
], AdminEventsController);
export { AdminEventsController };
//# sourceMappingURL=events.controller.js.map