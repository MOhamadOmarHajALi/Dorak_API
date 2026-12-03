import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Roles, CurrentUser } from '../auth/decorators.js';
import * as jwtAuthGuard from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { GOVERNORATES } from '../common/config/governorates.js';
import { CartService } from './cart.service.js';
import {
  CreateOrderDto, ListAdminOrdersQuery, ListMyOrdersQuery, PostRentalPurchaseDto, QuoteDto, UpdateOrderStatusDto,
} from './dto/create-order.dto.js';
import { OrdersService } from './orders.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('governorates')
export class GovernoratesController {
  @Get()
  list() {
    return Object.entries(GOVERNORATES).map(([key, g]) => ({ key, nameAr: g.nameAr, deliveryFee: g.deliveryFee, isActive: true }));
  }
}
@ApiBearerAuth()
@Controller('cart')
export class CartController {
  constructor(private readonly cart: CartService) {}

  @Post('quote') @HttpCode(200) @Throttle({ default: { limit: 60, ttl: 60_000 } })
  quote(@Body() dto: QuoteDto) { return this.cart.quote(dto); }
}
@ApiBearerAuth()
@Controller('orders')
@UseGuards(jwtAuthGuard.JwtAuthGuard)
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Post() @Throttle({ default: { limit: 5, ttl: 60_000 } })
  create(@CurrentUser() u: jwtAuthGuard.AuthUser, @Body() dto: CreateOrderDto) { return this.orders.create(u.id, dto); }

  @Get('me')
  mine(@CurrentUser() u: jwtAuthGuard.AuthUser, @Query() q: ListMyOrdersQuery) { return this.orders.listMine(u.id, q); }

  @Get('me/:id')
  one(@CurrentUser() u: jwtAuthGuard.AuthUser, @Param('id', ParseUUIDPipe) id: string) { return this.orders.findMine(u.id, id); }
      @Get('me/:id/purchase-options')
  purchaseOptions(@CurrentUser() u: jwtAuthGuard.AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.orders.purchaseOptions(u.id, id);
  }

  @Post(':id/post-rental-purchase') @Throttle({ default: { limit: 5, ttl: 60_000 } })
  postRentalPurchase(
    @CurrentUser() u: jwtAuthGuard.AuthUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: PostRentalPurchaseDto,
  ) {
    return this.orders.postRentalPurchase(u.id, id, dto);
  }
}
@ApiBearerAuth()
@Controller('admin/orders')
@UseGuards(jwtAuthGuard.JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminOrdersController {
  constructor(private readonly orders: OrdersService) {}
  

  @Get()
  list(@Query() q: ListAdminOrdersQuery) { return this.orders.listAdmin(q); }

  @Get(':id')
  one(@Param('id', ParseUUIDPipe) id: string) { return this.orders.findAdmin(id); }

  @Patch(':id/status')
  status(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.orders.updateStatus(id, dto.status);
  }

}