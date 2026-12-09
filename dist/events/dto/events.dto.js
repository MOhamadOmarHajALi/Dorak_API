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
import { IsEnum, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength, } from 'class-validator';
import { EventStatus, Governorate, RequestType } from '../../generated/prisma/enums.js';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
const YMD = /^\d{4}-\d{2}-\d{2}$/;
export class CreateEventRequestDto {
    name;
    organization;
    requestType;
    governorate;
    estimatedPeople;
    requestedDate;
    details;
    phone;
    website;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String, minLength: 2, maxLength: 160 }, organization: { required: false, type: () => String, maxLength: 180 }, requestType: { required: true, enum: ["event", "b2b"] }, governorate: { required: true, enum: ["Aleppo", "Damascus", "Latakia", "Homs"] }, estimatedPeople: { required: true, type: () => Number, minimum: 1, maximum: 5000 }, requestedDate: { required: false, type: () => String }, details: { required: true, type: () => String, minLength: 5, maxLength: 2000 }, phone: { required: true, type: () => String }, website: { required: false, type: () => String, maxLength: 200 } };
    }
}
__decorate([
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(160),
    __metadata("design:type", String)
], CreateEventRequestDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(180),
    __metadata("design:type", String)
], CreateEventRequestDto.prototype, "organization", void 0);
__decorate([
    IsEnum(RequestType),
    __metadata("design:type", String)
], CreateEventRequestDto.prototype, "requestType", void 0);
__decorate([
    IsEnum(Governorate),
    __metadata("design:type", String)
], CreateEventRequestDto.prototype, "governorate", void 0);
__decorate([
    IsInt(),
    Min(1),
    Max(5000),
    __metadata("design:type", Number)
], CreateEventRequestDto.prototype, "estimatedPeople", void 0);
__decorate([
    IsOptional(),
    Matches(YMD, { message: 'صيغة التاريخ YYYY-MM-DD' }),
    __metadata("design:type", String)
], CreateEventRequestDto.prototype, "requestedDate", void 0);
__decorate([
    trim(),
    IsString(),
    MinLength(5),
    MaxLength(2000),
    __metadata("design:type", String)
], CreateEventRequestDto.prototype, "details", void 0);
__decorate([
    trim(),
    IsString(),
    __metadata("design:type", String)
], CreateEventRequestDto.prototype, "phone", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], CreateEventRequestDto.prototype, "website", void 0);
export class ListEventRequestsQuery extends PaginationDto {
    status;
    type;
    governorate;
    q;
    from;
    to;
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: false, enum: ["new", "contacted", "confirmed", "done", "cancelled"] }, type: { required: false, enum: ["event", "b2b"] }, governorate: { required: false, enum: ["Aleppo", "Damascus", "Latakia", "Homs"] }, q: { required: false, type: () => String, maxLength: 100 }, from: { required: false, type: () => String }, to: { required: false, type: () => String } };
    }
}
__decorate([
    IsOptional(),
    IsEnum(EventStatus),
    __metadata("design:type", String)
], ListEventRequestsQuery.prototype, "status", void 0);
__decorate([
    IsOptional(),
    IsEnum(RequestType),
    __metadata("design:type", String)
], ListEventRequestsQuery.prototype, "type", void 0);
__decorate([
    IsOptional(),
    IsEnum(Governorate),
    __metadata("design:type", String)
], ListEventRequestsQuery.prototype, "governorate", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], ListEventRequestsQuery.prototype, "q", void 0);
__decorate([
    IsOptional(),
    Matches(YMD, { message: 'صيغة التاريخ YYYY-MM-DD' }),
    __metadata("design:type", String)
], ListEventRequestsQuery.prototype, "from", void 0);
__decorate([
    IsOptional(),
    Matches(YMD, { message: 'صيغة التاريخ YYYY-MM-DD' }),
    __metadata("design:type", String)
], ListEventRequestsQuery.prototype, "to", void 0);
export class UpdateEventRequestDto {
    status;
    adminNotes;
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: false, enum: ["new", "contacted", "confirmed", "done", "cancelled"] }, adminNotes: { required: false, type: () => String, maxLength: 2000 } };
    }
}
__decorate([
    IsOptional(),
    IsEnum(EventStatus),
    __metadata("design:type", String)
], UpdateEventRequestDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(2000),
    __metadata("design:type", String)
], UpdateEventRequestDto.prototype, "adminNotes", void 0);
//# sourceMappingURL=events.dto.js.map