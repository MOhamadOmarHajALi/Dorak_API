var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi from "@nestjs/swagger";
import { applyDecorators } from '@nestjs/common';
import { PartialType } from '@nestjs/mapped-types';
import { Transform, Type } from 'class-transformer';
import { ArrayMaxSize, ArrayMinSize, IsArray, IsBoolean, IsEnum, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, IsUrl, IsUUID, Matches, Max, MaxLength, Min, MinLength, ValidateNested, } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { ProductType } from '../../generated/prisma/client.js';
import { UPLOAD_REF } from '../../uploads/uploads.constants.js';
const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
const bool = () => Transform(({ value }) => value === 'true' || value === true);
const money = () => applyDecorators(IsNumber({ maxDecimalPlaces: 2 }), IsPositive(), Max(99_999_999));
const strings = (maxLen, maxItems) => applyDecorators(IsArray(), ArrayMaxSize(maxItems), IsString({ each: true }), MaxLength(maxLen, { each: true }));
const SLUG_RULE = /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u;
const UPLOAD_MSG = 'مسار الصورة غير صالح، ارفعها عبر /admin/uploads/images';
export class PackageGameDto {
    name;
    description;
    imageUrl;
    rulesVideoUrl;
    guideText;
    componentsChecklist;
    singlePurchasePrice;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String, minLength: 2, maxLength: 180 }, description: { required: true, type: () => String, minLength: 2, maxLength: 1000 }, imageUrl: { required: false, type: () => String }, rulesVideoUrl: { required: false, type: () => String, maxLength: 500, format: "uri" }, guideText: { required: false, type: () => String, maxLength: 5000 }, componentsChecklist: { required: true, type: () => [String] }, singlePurchasePrice: { required: true, type: () => Number } };
    }
}
__decorate([
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(180),
    __metadata("design:type", String)
], PackageGameDto.prototype, "name", void 0);
__decorate([
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(1000),
    __metadata("design:type", String)
], PackageGameDto.prototype, "description", void 0);
__decorate([
    IsOptional(),
    IsString(),
    Matches(UPLOAD_REF, { message: UPLOAD_MSG }),
    __metadata("design:type", String)
], PackageGameDto.prototype, "imageUrl", void 0);
__decorate([
    IsOptional(),
    IsUrl({ require_protocol: true }),
    MaxLength(500),
    __metadata("design:type", String)
], PackageGameDto.prototype, "rulesVideoUrl", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(5000),
    __metadata("design:type", String)
], PackageGameDto.prototype, "guideText", void 0);
__decorate([
    strings(120, 50),
    __metadata("design:type", Array)
], PackageGameDto.prototype, "componentsChecklist", void 0);
__decorate([
    money(),
    __metadata("design:type", Number)
], PackageGameDto.prototype, "singlePurchasePrice", void 0);
export class ProductFieldsDto {
    categoryId;
    name;
    slug;
    description;
    ageMin;
    playersMin;
    playersMax;
    playTime;
    rentalPrice;
    purchasePrice;
    rulesVideoUrl;
    guideText;
    componentsChecklist;
    images;
    totalQuantity;
    packageGames;
    static _OPENAPI_METADATA_FACTORY() {
        return { categoryId: { required: true, type: () => String, format: "uuid" }, name: { required: true, type: () => String, minLength: 2, maxLength: 180 }, slug: { required: false, type: () => String, maxLength: 200 }, description: { required: true, type: () => String, minLength: 2, maxLength: 3000 }, ageMin: { required: true, type: () => Number, minimum: 0, maximum: 21 }, playersMin: { required: true, type: () => Number, minimum: 1, maximum: 50 }, playersMax: { required: true, type: () => Number, minimum: 1, maximum: 50 }, playTime: { required: true, type: () => Number, minimum: 1, maximum: 600 }, rentalPrice: { required: true, type: () => Number }, purchasePrice: { required: true, type: () => Number }, rulesVideoUrl: { required: false, type: () => String, maxLength: 500, format: "uri" }, guideText: { required: false, type: () => String, maxLength: 5000 }, componentsChecklist: { required: false, type: () => [String] }, images: { required: false, type: () => [String], maxItems: 10 }, totalQuantity: { required: true, type: () => Number, minimum: 0, maximum: 10000 }, packageGames: { required: false, type: () => [PackageGameDto], minItems: 3, maxItems: 3 } };
    }
}
__decorate([
    IsUUID('4'),
    __metadata("design:type", String)
], ProductFieldsDto.prototype, "categoryId", void 0);
__decorate([
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(180),
    __metadata("design:type", String)
], ProductFieldsDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(200),
    Matches(SLUG_RULE, { message: 'المعرّف (slug) غير صالح' }),
    __metadata("design:type", String)
], ProductFieldsDto.prototype, "slug", void 0);
__decorate([
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(3000),
    __metadata("design:type", String)
], ProductFieldsDto.prototype, "description", void 0);
__decorate([
    IsInt(),
    Min(0),
    Max(21),
    __metadata("design:type", Number)
], ProductFieldsDto.prototype, "ageMin", void 0);
__decorate([
    IsInt(),
    Min(1),
    Max(50),
    __metadata("design:type", Number)
], ProductFieldsDto.prototype, "playersMin", void 0);
__decorate([
    IsInt(),
    Min(1),
    Max(50),
    __metadata("design:type", Number)
], ProductFieldsDto.prototype, "playersMax", void 0);
__decorate([
    IsInt(),
    Min(1),
    Max(600),
    __metadata("design:type", Number)
], ProductFieldsDto.prototype, "playTime", void 0);
__decorate([
    money(),
    __metadata("design:type", Number)
], ProductFieldsDto.prototype, "rentalPrice", void 0);
__decorate([
    money(),
    __metadata("design:type", Number)
], ProductFieldsDto.prototype, "purchasePrice", void 0);
__decorate([
    IsOptional(),
    IsUrl({ require_protocol: true }),
    MaxLength(500),
    __metadata("design:type", String)
], ProductFieldsDto.prototype, "rulesVideoUrl", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(5000),
    __metadata("design:type", String)
], ProductFieldsDto.prototype, "guideText", void 0);
__decorate([
    IsOptional(),
    strings(120, 50),
    __metadata("design:type", Array)
], ProductFieldsDto.prototype, "componentsChecklist", void 0);
__decorate([
    IsOptional(),
    IsArray(),
    ArrayMaxSize(10),
    IsString({ each: true }),
    Matches(UPLOAD_REF, { each: true, message: UPLOAD_MSG }),
    __metadata("design:type", Array)
], ProductFieldsDto.prototype, "images", void 0);
__decorate([
    IsInt(),
    Min(0),
    Max(10_000),
    __metadata("design:type", Number)
], ProductFieldsDto.prototype, "totalQuantity", void 0);
__decorate([
    IsOptional(),
    IsArray(),
    ArrayMinSize(3),
    ArrayMaxSize(3),
    ValidateNested({ each: true }),
    Type(() => PackageGameDto),
    __metadata("design:type", Array)
], ProductFieldsDto.prototype, "packageGames", void 0);
export class CreateProductDto extends ProductFieldsDto {
    productType;
    static _OPENAPI_METADATA_FACTORY() {
        return { productType: { required: true, enum: ["package", "strategy_game"] } };
    }
}
__decorate([
    IsEnum(ProductType),
    __metadata("design:type", String)
], CreateProductDto.prototype, "productType", void 0);
export class UpdateProductDto extends PartialType(ProductFieldsDto) {
    isActive;
    static _OPENAPI_METADATA_FACTORY() {
        return { isActive: { required: false, type: () => Boolean } };
    }
}
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateProductDto.prototype, "isActive", void 0);
export class ListProductsQuery extends PaginationDto {
    type;
    category;
    players;
    age;
    available;
    q;
    sort;
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: false, enum: ["package", "strategy_game"] }, category: { required: false, type: () => String, maxLength: 120 }, players: { required: false, type: () => Number, minimum: 1, maximum: 50 }, age: { required: false, type: () => Number, minimum: 0, maximum: 21 }, available: { required: false, type: () => Boolean }, q: { required: false, type: () => String, maxLength: 100 }, sort: { required: false, enum: ["newest", "price_asc", "price_desc"], enum: ['newest', 'price_asc', 'price_desc'] } };
    }
}
__decorate([
    IsOptional(),
    IsEnum(ProductType),
    __metadata("design:type", String)
], ListProductsQuery.prototype, "type", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], ListProductsQuery.prototype, "category", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(50),
    __metadata("design:type", Number)
], ListProductsQuery.prototype, "players", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(0),
    Max(21),
    __metadata("design:type", Number)
], ListProductsQuery.prototype, "age", void 0);
__decorate([
    IsOptional(),
    bool(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ListProductsQuery.prototype, "available", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], ListProductsQuery.prototype, "q", void 0);
__decorate([
    IsOptional(),
    IsIn(['newest', 'price_asc', 'price_desc']),
    __metadata("design:type", String)
], ListProductsQuery.prototype, "sort", void 0);
export class ListAdminProductsQuery extends PaginationDto {
    type;
    categoryId;
    q;
    includeInactive;
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: false, enum: ["package", "strategy_game"] }, categoryId: { required: false, type: () => String, format: "uuid" }, q: { required: false, type: () => String, maxLength: 100 }, includeInactive: { required: false, type: () => Boolean } };
    }
}
__decorate([
    IsOptional(),
    IsEnum(ProductType),
    __metadata("design:type", String)
], ListAdminProductsQuery.prototype, "type", void 0);
__decorate([
    IsOptional(),
    IsUUID('4'),
    __metadata("design:type", String)
], ListAdminProductsQuery.prototype, "categoryId", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], ListAdminProductsQuery.prototype, "q", void 0);
__decorate([
    IsOptional(),
    bool(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], ListAdminProductsQuery.prototype, "includeInactive", void 0);
//# sourceMappingURL=products.dto.js.map