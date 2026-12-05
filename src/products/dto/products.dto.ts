import { applyDecorators } from '@nestjs/common';
import { PartialType } from '@nestjs/mapped-types';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize, ArrayMinSize, IsArray, IsBoolean, IsEnum, IsIn, IsInt, IsNumber, IsOptional,
  IsPositive, IsString, IsUrl, IsUUID, Matches, Max, MaxLength, Min, MinLength, ValidateNested,
} from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { ProductType } from '../../generated/prisma/client.js';
import { UPLOAD_REF } from '../../uploads/uploads.constants.js';


const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
const bool = () => Transform(({ value }) => value === 'true' || value === true);
const money = () => applyDecorators(IsNumber({ maxDecimalPlaces: 2 }), IsPositive(), Max(99_999_999));
const strings = (maxLen: number, maxItems: number) =>
  applyDecorators(IsArray(), ArrayMaxSize(maxItems), IsString({ each: true }), MaxLength(maxLen, { each: true }));
const SLUG_RULE = /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u;
const UPLOAD_MSG = 'مسار الصورة غير صالح، ارفعها عبر /admin/uploads/images';
export class PackageGameDto {
  @trim() @IsString() @MinLength(2) @MaxLength(180) name: string;
  @trim() @IsString() @MinLength(2) @MaxLength(1000) description: string;
  @IsOptional() @IsString() @Matches(UPLOAD_REF, { message: UPLOAD_MSG })
  imageUrl?: string;
  @IsOptional() @IsUrl({ require_protocol: true }) @MaxLength(500) rulesVideoUrl?: string;
  @IsOptional() @IsString() @MaxLength(5000) guideText?: string;
  @strings(120, 50) componentsChecklist: string[];
  @money() singlePurchasePrice: number;
}

export class ProductFieldsDto {
  @IsUUID('4') categoryId: string;
  @trim() @IsString() @MinLength(2) @MaxLength(180) name: string;

  @IsOptional() @trim() @IsString() @MaxLength(200)
  @Matches(SLUG_RULE, { message: 'المعرّف (slug) غير صالح' })
  slug?: string;

  @trim() @IsString() @MinLength(2) @MaxLength(3000) description: string;
  @IsInt() @Min(0) @Max(21) ageMin: number;
  @IsInt() @Min(1) @Max(50) playersMin: number;
  @IsInt() @Min(1) @Max(50) playersMax: number;
  @IsInt() @Min(1) @Max(600) playTime: number;
  @money() rentalPrice: number;
  @money() purchasePrice: number;

  // للاستراتيجية فقط. أما الباقة فتُدخل هذه الحقول داخل كل لعبة صغيرة
  @IsOptional() @IsUrl({ require_protocol: true }) @MaxLength(500) rulesVideoUrl?: string;
  @IsOptional() @IsString() @MaxLength(5000) guideText?: string;
  @IsOptional() @strings(120, 50) componentsChecklist?: string[];

  @IsOptional() @IsArray() @ArrayMaxSize(10) @IsString({ each: true })
  @Matches(UPLOAD_REF, { each: true, message: UPLOAD_MSG })
  images?: string[];
  @IsInt() @Min(0) @Max(10_000) totalQuantity: number;

  @IsOptional() @IsArray() @ArrayMinSize(3) @ArrayMaxSize(3)
  @ValidateNested({ each: true }) @Type(() => PackageGameDto)
  packageGames?: PackageGameDto[];
}

export class CreateProductDto extends ProductFieldsDto {
  @IsEnum(ProductType) productType: ProductType;
}

export class UpdateProductDto extends PartialType(ProductFieldsDto) {
  @IsOptional() @IsBoolean() isActive?: boolean;   // لإعادة تفعيل منتج محذوف ناعماً
}

export class ListProductsQuery extends PaginationDto {
  @IsOptional() @IsEnum(ProductType) type?: ProductType;
  @IsOptional() @trim() @IsString() @MaxLength(120) category?: string;           // slug التصنيف
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(50) players?: number;  // عدد اللاعبين
  @IsOptional() @Type(() => Number) @IsInt() @Min(0) @Max(21) age?: number;      // عمر اللاعب
  @IsOptional() @bool() @IsBoolean() available?: boolean;
  @IsOptional() @trim() @IsString() @MaxLength(100) q?: string;
  @IsOptional() @IsIn(['newest', 'price_asc', 'price_desc']) sort?: 'newest' | 'price_asc' | 'price_desc';
}

export class ListAdminProductsQuery extends PaginationDto {
  @IsOptional() @IsEnum(ProductType) type?: ProductType;
  @IsOptional() @IsUUID('4') categoryId?: string;
  @IsOptional() @trim() @IsString() @MaxLength(100) q?: string;
  @IsOptional() @bool() @IsBoolean() includeInactive?: boolean;
}