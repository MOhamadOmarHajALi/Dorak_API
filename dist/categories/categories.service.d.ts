import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCategoryDto, ListCategoriesQuery, UpdateCategoryDto } from './dto/create-category.dto.js';
export declare class CategoriesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    listPublic(): Prisma.PrismaPromise<{
        id: string;
        name: string;
        slug: string;
    }[]>;
    listAdmin(q: ListCategoriesQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        _count: {
            products: number;
        };
    } & {
        id: string;
        createdAt: Date;
        name: string;
        slug: string;
    }>>;
    findOne(id: string): Promise<{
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
    private assertFree;
    private uniqueSlug;
}
