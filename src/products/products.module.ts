import { Module } from '@nestjs/common';
import { AdminProductsController, BoxController, PublicProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
import { UploadsModule } from '../uploads/uploads.module.js';

@Module({
  imports: [UploadsModule],
  controllers: [PublicProductsController, BoxController, AdminProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}