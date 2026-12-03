import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Roles } from '../auth/decorators.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { CreateCategoryDto, ListCategoriesQuery, UpdateCategoryDto } from './dto/create-category.dto.js';
import { CategoriesService } from './categories.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('categories')
export class PublicCategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  list() { return this.categories.listPublic(); }
}
@ApiBearerAuth()
@Controller('admin/categories')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminCategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  list(@Query() q: ListCategoriesQuery) { return this.categories.listAdmin(q); }

  @Get(':id')
  one(@Param('id', ParseUUIDPipe) id: string) { return this.categories.findOne(id); }

  @Post()
  create(@Body() dto: CreateCategoryDto) { return this.categories.create(dto); }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateCategoryDto) {
    return this.categories.update(id, dto);
  }

  @Delete(':id') @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) { await this.categories.remove(id); }
}