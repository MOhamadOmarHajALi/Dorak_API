import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { ProductType } from '../../generated/prisma/client.js';
export declare class PackageGameDto {
    name: string;
    description: string;
    imageUrl?: string;
    rulesVideoUrl?: string;
    guideText?: string;
    componentsChecklist: string[];
    singlePurchasePrice: number;
}
export declare class ProductFieldsDto {
    categoryId: string;
    name: string;
    slug?: string;
    description: string;
    ageMin: number;
    playersMin: number;
    playersMax: number;
    playTime: number;
    rentalPrice: number;
    purchasePrice: number;
    rulesVideoUrl?: string;
    guideText?: string;
    componentsChecklist?: string[];
    images?: string[];
    totalQuantity: number;
    packageGames?: PackageGameDto[];
}
export declare class CreateProductDto extends ProductFieldsDto {
    productType: ProductType;
}
declare const UpdateProductDto_base: import("@nestjs/mapped-types").MappedType<Partial<ProductFieldsDto>>;
export declare class UpdateProductDto extends UpdateProductDto_base {
    isActive?: boolean;
}
export declare class ListProductsQuery extends PaginationDto {
    type?: ProductType;
    category?: string;
    players?: number;
    age?: number;
    available?: boolean;
    q?: string;
    sort?: 'newest' | 'price_asc' | 'price_desc';
}
export declare class ListAdminProductsQuery extends PaginationDto {
    type?: ProductType;
    categoryId?: string;
    q?: string;
    includeInactive?: boolean;
}
export {};
