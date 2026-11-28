import { Module } from '@nestjs/common';
import { CartService } from './cart.service.js';
import { AdminOrdersController, CartController, GovernoratesController, OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [GovernoratesController, CartController, OrdersController, AdminOrdersController],
  providers: [CartService, OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}