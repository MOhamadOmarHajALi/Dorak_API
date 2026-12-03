import { Transform } from 'class-transformer';
import { IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto.js';

const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
const SLUG_RULE = /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u;

export class CreateCategoryDto {
  @trim() @IsString() @MinLength(2) @MaxLength(100)
  name: string;

  @IsOptional() @trim() @IsString() @MaxLength(120)
  @Matches(SLUG_RULE, { message: 'المعرّف (slug) غير صالح' })
  slug?: string;
}

export class UpdateCategoryDto {
  @IsOptional() @trim() @IsString() @MinLength(2) @MaxLength(100)
  name?: string;

  @IsOptional() @trim() @IsString() @MaxLength(120)
  @Matches(SLUG_RULE, { message: 'المعرّف (slug) غير صالح' })
  slug?: string;
}

export class ListCategoriesQuery extends PaginationDto {
  @IsOptional() @trim() @IsString() @MaxLength(100)
  q?: string;
}