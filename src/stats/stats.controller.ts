import { Controller, Get, UseGuards } from '@nestjs/common';
import { Roles } from '../auth/decorators.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { StatsService } from './stats.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('admin/stats')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class StatsController {
  constructor(private readonly stats: StatsService) {}

  @Get()
  overview() { return this.stats.overview(); }
}