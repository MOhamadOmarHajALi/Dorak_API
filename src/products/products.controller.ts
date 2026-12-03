import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Roles } from '../auth/decorators.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { CreateProductDto, ListAdminProductsQuery, ListProductsQuery, UpdateProductDto } from './dto/products.dto.js';
import { ProductsService } from './products.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@Controller('products')
export class PublicProductsController {
  constructor(private readonly products: ProductsService) {}
  
  @Get()
  list(@Query() q: ListProductsQuery) { return this.products.listPublic(q); }
  
  @Get(':id/alternatives')
  alternatives(@Param('id', ParseUUIDPipe) id: string) { return this.products.alternatives(id); }
  
  @Get(':slug')
  detail(@Param('slug') slug: string) { return this.products.detailPublic(slug); }
}

@Controller('box')
export class BoxController {
  constructor(private readonly products: ProductsService) {}
  
  @Get(':slug')
  box(@Param('slug') slug: string) { return this.products.box(slug); }
}

@ApiBearerAuth()
@Controller('admin/products')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  list(@Query() q: ListAdminProductsQuery) { return this.products.listAdmin(q); }

  @Get(':id')
  one(@Param('id', ParseUUIDPipe) id: string) { return this.products.findAdmin(id); }

  @Post()
  create(@Body() dto: CreateProductDto) { return this.products.create(dto); }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateProductDto) {
    return this.products.update(id, dto);
  }

  @Delete(':id') @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) { await this.products.remove(id); }
}