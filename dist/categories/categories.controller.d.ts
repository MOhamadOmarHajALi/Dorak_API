import { CreateCategoryDto, ListCategoriesQuery, UpdateCategoryDto } from './dto/create-category.dto.js';
import { CategoriesService } from './categories.service.js';
export declare class PublicCategoriesController {
    private readonly categories;
    constructor(categories: CategoriesService);
    list(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        name: string;
        slug: string;
    }[]>;
}
export declare class AdminCategoriesController {
    private readonly categories;
    constructor(categories: CategoriesService);
    list(q: ListCategoriesQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        _count: {
            products: number;
        };
    } & {
        id: string;
        createdAt: Date;
        name: string;
        slug: string;
    }>>;
    one(id: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        slug: string;
    }>;
    create(dto: CreateCategoryDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        slug: string;
    }>;
    update(id: string, dto: UpdateCategoryDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        slug: string;
    }>;
    remove(id: string): Promise<void>;
}
