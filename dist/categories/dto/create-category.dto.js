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
import { Transform } from 'class-transformer';
import { IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
const SLUG_RULE = /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u;
export class CreateCategoryDto {
    name;
    slug;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String, minLength: 2, maxLength: 100 }, slug: { required: false, type: () => String, maxLength: 120 } };
    }
}
__decorate([
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(100),
    __metadata("design:type", String)
], CreateCategoryDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(120),
    Matches(SLUG_RULE, { message: 'المعرّف (slug) غير صالح' }),
    __metadata("design:type", String)
], CreateCategoryDto.prototype, "slug", void 0);
export class UpdateCategoryDto {
    name;
    slug;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: false, type: () => String, minLength: 2, maxLength: 100 }, slug: { required: false, type: () => String, maxLength: 120 } };
    }
}
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(100),
    __metadata("design:type", String)
], UpdateCategoryDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(120),
    Matches(SLUG_RULE, { message: 'المعرّف (slug) غير صالح' }),
    __metadata("design:type", String)
], UpdateCategoryDto.prototype, "slug", void 0);
export class ListCategoriesQuery extends PaginationDto {
    q;
    static _OPENAPI_METADATA_FACTORY() {
        return { q: { required: false, type: () => String, maxLength: 100 } };
    }
}
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], ListCategoriesQuery.prototype, "q", void 0);
//# sourceMappingURL=create-category.dto.js.map