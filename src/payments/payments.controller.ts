import {
  Body, Controller, Headers, HttpCode, Param, ParseUUIDPipe, Patch, Post, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import { CurrentUser, Roles } from '../auth/decorators.js';
import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { PaymentsService } from './payments.service.js';
import type { NexiWebhook } from './payments.types.js';

@ApiBearerAuth()
@Controller('payments')
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @Post('orders/:orderId/checkout')
  @HttpCode(200)
  @UseGuards(jwtAuthGuard.JwtAuthGuard)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  checkout(
    @CurrentUser() u: jwtAuthGuard.AuthUser,
    @Param('orderId', ParseUUIDPipe) orderId: string,
  ) {
    return this.payments.checkout(u.id, orderId);
  }

  @Post('webhook')
  @HttpCode(200)
  @SkipThrottle()
  webhook(@Headers('authorization') auth: string | undefined, @Body() body: NexiWebhook) {
    return this.payments.handleWebhook(auth, body);
  }
}

@ApiBearerAuth()
@Controller('admin/orders')
@UseGuards(jwtAuthGuard.JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminPaymentsController {
  constructor(private readonly payments: PaymentsService) {}

  @Patch(':id/cod-collected')
  collected(
    @CurrentUser() u: jwtAuthGuard.AuthUser,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.payments.markCodCollected(id, u.id);
  }
}