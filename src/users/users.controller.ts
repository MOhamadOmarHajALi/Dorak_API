import { Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Query, UseGuards } from '@nestjs/common';
import { CurrentUser, Roles } from '../auth/decorators.js';
import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { ListUsersQuery } from './dto/users.dto.js';
import { UsersService } from './users.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('admin/users')
@UseGuards(jwtAuthGuard.JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminUsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  list(@Query() q: ListUsersQuery) { return this.users.list(q); }

  @Get(':id/history')
  history(@Param('id', ParseUUIDPipe) id: string) { return this.users.history(id); }

  @Delete(':id') @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() actor: jwtAuthGuard.AuthUser) {
    await this.users.remove(id, actor.id);
  }
}