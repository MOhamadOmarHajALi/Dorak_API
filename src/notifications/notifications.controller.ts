import { Controller, Get, Param, ParseUUIDPipe, Patch, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators.js';
import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { ListNotificationsQuery } from './dto/list-notifications.dto.js';
import { NotificationsService } from './notifications.service.js';

@ApiBearerAuth()
@Controller('notifications')
@UseGuards(jwtAuthGuard.JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) { }

  @Get()
  list(@CurrentUser() u: jwtAuthGuard.AuthUser, @Query() q: ListNotificationsQuery) {
    return this.notifications.list(u.id, q);
  }

  @Get('unread-count')
  unreadCount(@CurrentUser() u: jwtAuthGuard.AuthUser) {
    return this.notifications.unreadCount(u.id);
  }

  @Patch('read-all')
  readAll(@CurrentUser() u: jwtAuthGuard.AuthUser) {
    return this.notifications.markAllRead(u.id);
  }

  @Patch(':id/read')
  read(@CurrentUser() u: jwtAuthGuard.AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.notifications.markRead(u.id, id);
  }
  @Get(':id')
  findOne(@CurrentUser() u: jwtAuthGuard.AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.notifications.findOne(u.id, id);
  }
}