import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize, ArrayMinSize, Equals, IsArray, IsBoolean, IsDateString, IsEnum, IsIn,
  IsInt,
  IsOptional, IsString, IsUUID, Max, MaxLength, Min, MinLength, ValidateIf, ValidateNested,
} from 'class-validator';
import { Governorate, OrderStatus, OrderType, PaymentMethod } from '../../generated/prisma/client.js';
import { MAX_CART_ITEMS, MAX_RENTAL_WEEKS } from '../orders.constants.js';
import { PaginationDto } from '../../common/dto/pagination.dto.js';

const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));

export class CartItemDto {
  @IsUUID('4') productId: string;
  @IsEnum(OrderType) type: OrderType;

  // عدد أسابيع الإيجار (للإيجار فقط، الافتراضي 1)
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(MAX_RENTAL_WEEKS)
  rentalWeeks?: number;
}

export class QuoteDto {
  @IsArray() @ArrayMinSize(1) @ArrayMaxSize(MAX_CART_ITEMS)
  @ValidateNested({ each: true }) @Type(() => CartItemDto)
  items: CartItemDto[];

  @IsOptional() @IsEnum(Governorate) governorate?: Governorate;
}

export class CreateOrderDto {
  @IsArray() @ArrayMinSize(1) @ArrayMaxSize(MAX_CART_ITEMS)
  @ValidateNested({ each: true }) @Type(() => CartItemDto)
  items: CartItemDto[];

  @trim() @IsString() @MinLength(5) @MaxLength(500)
  addressDetails: string;

  @IsBoolean() @Equals(true, { message: 'يجب الموافقة على الشروط' })
  acceptTerms: boolean;
  @IsOptional() @IsEnum(PaymentMethod) paymentMethod?: PaymentMethod;
}

export class ListMyOrdersQuery extends PaginationDto {
  @IsOptional() @IsEnum(OrderStatus) status?: OrderStatus;
}

export class ListAdminOrdersQuery extends PaginationDto {
  @IsOptional() @IsEnum(OrderStatus) status?: OrderStatus;
  @IsOptional() @IsEnum(Governorate) governorate?: Governorate;
  @IsOptional() @IsIn(['rent', 'buy', 'buy_after_trial']) kind?: 'rent' | 'buy' | 'buy_after_trial';
  @IsOptional() @trim() @IsString() @MaxLength(100) q?: string;   // رقم الطلب أو اسم/هاتف العميل
  @IsOptional() @IsDateString() from?: string;
  @IsOptional() @IsDateString() to?: string;
}

export class UpdateOrderStatusDto {
  @IsEnum(OrderStatus) status: OrderStatus;
}
export class PostRentalPurchaseDto {
  @IsIn(['package', 'game']) scope: 'package' | 'game';

  @ValidateIf((o) => o.scope === 'game')
  @IsUUID('4')
  packageGameId?: string;
}