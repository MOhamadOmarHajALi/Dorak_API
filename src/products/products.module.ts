import { Module } from '@nestjs/common';
import { AdminProductsController, BoxController, PublicProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

@Module({
  controllers: [PublicProductsController, BoxController, AdminProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}