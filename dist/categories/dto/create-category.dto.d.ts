import { PaginationDto } from '../../common/dto/pagination.dto.js';
export declare class CreateCategoryDto {
    name: string;
    slug?: string;
}
export declare class UpdateCategoryDto {
    name?: string;
    slug?: string;
}
export declare class ListCategoriesQuery extends PaginationDto {
    q?: string;
}
