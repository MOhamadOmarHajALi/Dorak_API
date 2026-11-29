var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi from "@nestjs/swagger";
import { Controller, Get, UseGuards } from '@nestjs/common';
import { Roles } from '../auth/decorators.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { StatsService } from './stats.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
let StatsController = class StatsController {
    stats;
    constructor(stats) {
        this.stats = stats;
    }
    overview() { return this.stats.overview(); }
};
__decorate([
    Get(),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], StatsController.prototype, "overview", null);
StatsController = __decorate([
    ApiBearerAuth(),
    Controller('admin/stats'),
    UseGuards(JwtAuthGuard, RolesGuard),
    Roles('admin'),
    __metadata("design:paramtypes", [StatsService])
], StatsController);
export { StatsController };
//# sourceMappingURL=stats.controller.js.map