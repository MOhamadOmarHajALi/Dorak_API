import { PartialType } from '@nestjs/swagger';
import { CreateProductDto } from './products.dto.js';

export class UpdateProductDto extends PartialType(CreateProductDto) {}
