import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Roles } from '../auth/decorators.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { CreateEventRequestDto, ListEventRequestsQuery, UpdateEventRequestDto } from './dto/events.dto.js';
import { EventsService } from './events.service.js';

@Controller('event-requests')
export class PublicEventsController {
  constructor(private readonly events: EventsService) {}

  @Post() @Throttle({ default: { limit: 3, ttl: 60_000 } })
  create(@Body() dto: CreateEventRequestDto) { return this.events.create(dto); }
}

@Controller('admin/event-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminEventsController {
  constructor(private readonly events: EventsService) {}

  @Get()
  list(@Query() q: ListEventRequestsQuery) { return this.events.listAdmin(q); }

  @Get(':id')
  one(@Param('id', ParseUUIDPipe) id: string) { return this.events.findAdmin(id); }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEventRequestDto) {
    return this.events.update(id, dto);
  }

  @Delete(':id') @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) { await this.events.remove(id); }
}