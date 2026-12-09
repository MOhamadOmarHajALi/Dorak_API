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
import { Transform, Type } from 'class-transformer';
import { ArrayMaxSize, ArrayMinSize, Equals, IsArray, IsBoolean, IsDateString, IsEnum, IsIn, IsInt, IsOptional, IsString, IsUUID, Max, MaxLength, Min, MinLength, ValidateIf, ValidateNested, } from 'class-validator';
import { Governorate, OrderStatus, OrderType, PaymentMethod } from '../../generated/prisma/client.js';
import { MAX_CART_ITEMS, MAX_RENTAL_WEEKS } from '../orders.constants.js';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
export class CartItemDto {
    productId;
    type;
    rentalWeeks;
    static _OPENAPI_METADATA_FACTORY() {
        return { productId: { required: true, type: () => String, format: "uuid" }, type: { required: true, enum: ["rent", "buy"] }, rentalWeeks: { required: false, type: () => Number, minimum: 1, maximum: MAX_RENTAL_WEEKS } };
    }
}
__decorate([
    IsUUID('4'),
    __metadata("design:type", String)
], CartItemDto.prototype, "productId", void 0);
__decorate([
    IsEnum(OrderType),
    __metadata("design:type", String)
], CartItemDto.prototype, "type", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(MAX_RENTAL_WEEKS),
    __metadata("design:type", Number)
], CartItemDto.prototype, "rentalWeeks", void 0);
export class QuoteDto {
    items;
    governorate;
    static _OPENAPI_METADATA_FACTORY() {
        return { items: { required: true, type: () => [CartItemDto], minItems: 1, maxItems: MAX_CART_ITEMS }, governorate: { required: false, enum: ["Aleppo", "Damascus", "Latakia", "Homs"] } };
    }
}
__decorate([
    IsArray(),
    ArrayMinSize(1),
    ArrayMaxSize(MAX_CART_ITEMS),
    ValidateNested({ each: true }),
    Type(() => CartItemDto),
    __metadata("design:type", Array)
], QuoteDto.prototype, "items", void 0);
__decorate([
    IsOptional(),
    IsEnum(Governorate),
    __metadata("design:type", String)
], QuoteDto.prototype, "governorate", void 0);
export class CreateOrderDto {
    items;
    addressDetails;
    acceptTerms;
    paymentMethod;
    static _OPENAPI_METADATA_FACTORY() {
        return { items: { required: true, type: () => [CartItemDto], minItems: 1, maxItems: MAX_CART_ITEMS }, addressDetails: { required: true, type: () => String, minLength: 5, maxLength: 500 }, acceptTerms: { required: true, type: () => Boolean }, paymentMethod: { required: false, enum: ["COD", "NEXI"] } };
    }
}
__decorate([
    IsArray(),
    ArrayMinSize(1),
    ArrayMaxSize(MAX_CART_ITEMS),
    ValidateNested({ each: true }),
    Type(() => CartItemDto),
    __metadata("design:type", Array)
], CreateOrderDto.prototype, "items", void 0);
__decorate([
    trim(),
    IsString(),
    MinLength(5),
    MaxLength(500),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "addressDetails", void 0);
__decorate([
    IsBoolean(),
    Equals(true, { message: 'يجب الموافقة على الشروط' }),
    __metadata("design:type", Boolean)
], CreateOrderDto.prototype, "acceptTerms", void 0);
__decorate([
    IsOptional(),
    IsEnum(PaymentMethod),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "paymentMethod", void 0);
export class ListMyOrdersQuery extends PaginationDto {
    status;
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: false, enum: ["Pending_Contact", "Confirmed", "Out_for_Delivery", "Rental_Active", "Returned_Completed", "Purchased_Completed", "Cancelled", "Awaiting_Payment"] } };
    }
}
__decorate([
    IsOptional(),
    IsEnum(OrderStatus),
    __metadata("design:type", String)
], ListMyOrdersQuery.prototype, "status", void 0);
export class ListAdminOrdersQuery extends PaginationDto {
    status;
    governorate;
    kind;
    q;
    from;
    to;
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: false, enum: ["Pending_Contact", "Confirmed", "Out_for_Delivery", "Rental_Active", "Returned_Completed", "Purchased_Completed", "Cancelled", "Awaiting_Payment"] }, governorate: { required: false, enum: ["Aleppo", "Damascus", "Latakia", "Homs"] }, kind: { required: false, enum: ["rent", "buy", "buy_after_trial"], enum: ['rent', 'buy', 'buy_after_trial'] }, q: { required: false, type: () => String, maxLength: 100 }, from: { required: false, type: () => String }, to: { required: false, type: () => String } };
    }
}
__decorate([
    IsOptional(),
    IsEnum(OrderStatus),
    __metadata("design:type", String)
], ListAdminOrdersQuery.prototype, "status", void 0);
__decorate([
    IsOptional(),
    IsEnum(Governorate),
    __metadata("design:type", String)
], ListAdminOrdersQuery.prototype, "governorate", void 0);
__decorate([
    IsOptional(),
    IsIn(['rent', 'buy', 'buy_after_trial']),
    __metadata("design:type", String)
], ListAdminOrdersQuery.prototype, "kind", void 0);
__decorate([
    IsOptional(),
    trim(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], ListAdminOrdersQuery.prototype, "q", void 0);
__decorate([
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], ListAdminOrdersQuery.prototype, "from", void 0);
__decorate([
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], ListAdminOrdersQuery.prototype, "to", void 0);
export class UpdateOrderStatusDto {
    status;
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: true, enum: ["Pending_Contact", "Confirmed", "Out_for_Delivery", "Rental_Active", "Returned_Completed", "Purchased_Completed", "Cancelled", "Awaiting_Payment"] } };
    }
}
__decorate([
    IsEnum(OrderStatus),
    __metadata("design:type", String)
], UpdateOrderStatusDto.prototype, "status", void 0);
export class PostRentalPurchaseDto {
    scope;
    packageGameId;
    static _OPENAPI_METADATA_FACTORY() {
        return { scope: { required: true, enum: ["package", "game"], enum: ['package', 'game'] }, packageGameId: { required: false, type: () => String, format: "uuid" } };
    }
}
__decorate([
    IsIn(['package', 'game']),
    __metadata("design:type", String)
], PostRentalPurchaseDto.prototype, "scope", void 0);
__decorate([
    ValidateIf((o) => o.scope === 'game'),
    IsUUID('4'),
    __metadata("design:type", String)
], PostRentalPurchaseDto.prototype, "packageGameId", void 0);
//# sourceMappingURL=create-order.dto.js.map