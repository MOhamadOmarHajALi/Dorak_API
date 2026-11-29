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
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { Governorate } from '../../generated/prisma/enums.js';
const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
export class ListUsersQuery extends PaginationDto {
    governorate;
    q;
    static _OPENAPI_METADATA_FACTORY() {
        return { governorate: { required: false, enum: ["Aleppo", "Damascus", "Latakia", "Homs"] }, q: { required: false, type: () => String, maxLength: 100 } };
    }
}
__decorate([
    IsOptional(),
    IsEnum(Governorate),
    __metadata("design:type", String)
], ListUsersQuery.prototype, "governorate", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], ListUsersQuery.prototype, "q", void 0);
//# sourceMappingURL=users.dto.js.map