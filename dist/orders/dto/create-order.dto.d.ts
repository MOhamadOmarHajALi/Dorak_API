import { Governorate, OrderStatus, OrderType, PaymentMethod } from '../../generated/prisma/client.js';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
export declare class CartItemDto {
    productId: string;
    type: OrderType;
    rentalWeeks?: number;
}
export declare class QuoteDto {
    items: CartItemDto[];
    governorate?: Governorate;
}
export declare class CreateOrderDto {
    items: CartItemDto[];
    addressDetails: string;
    acceptTerms: boolean;
    paymentMethod?: PaymentMethod;
}
export declare class ListMyOrdersQuery extends PaginationDto {
    status?: OrderStatus;
}
export declare class ListAdminOrdersQuery extends PaginationDto {
    status?: OrderStatus;
    governorate?: Governorate;
    kind?: 'rent' | 'buy' | 'buy_after_trial';
    q?: string;
    from?: string;
    to?: string;
}
export declare class UpdateOrderStatusDto {
    status: OrderStatus;
}
export declare class PostRentalPurchaseDto {
    scope: 'package' | 'game';
    packageGameId?: string;
}
