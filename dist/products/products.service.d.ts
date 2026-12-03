import { ProductType } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto, ListAdminProductsQuery, ListProductsQuery, UpdateProductDto } from './dto/products.dto.js';
import { UploadsService } from '../uploads/uploads.service.js';
export declare class ProductsService {
    private readonly prisma;
    private readonly uploads;
    constructor(prisma: PrismaService, uploads: UploadsService);
    listPublic(q: ListProductsQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        id: string;
        slug: string;
        name: string;
        productType: ProductType;
        category: {
            name: string;
            slug: string;
        };
        cover: string;
        rentalPrice: number;
        purchasePrice: number;
        ageMin: number;
        playersMin: number;
        playersMax: number;
        playTime: number;
        available: boolean;
        games: {
            slot: number;
            name: string;
        }[];
    }>>;
    detailPublic(slug: string): Promise<{
        id: string;
        slug: string;
        name: string;
        productType: ProductType;
        category: {
            name: string;
            slug: string;
        };
        description: string;
        images: string[];
        rentalPrice: number;
        purchasePrice: number;
        ageMin: number;
        playersMin: number;
        playersMax: number;
        playTime: number;
        available: boolean;
        rulesVideoUrl: string | null;
        games: {
            slot: number;
            name: string;
            description: string;
            imageUrl: string | null;
            rulesVideoUrl: string | null;
            singlePurchasePrice: number;
        }[];
    }>;
    alternatives(id: string): Promise<{
        id: string;
        slug: string;
        name: string;
        productType: ProductType;
        category: {
            name: string;
            slug: string;
        };
        cover: string;
        rentalPrice: number;
        purchasePrice: number;
        ageMin: number;
        playersMin: number;
        playersMax: number;
        playTime: number;
        available: boolean;
        games: {
            slot: number;
            name: string;
        }[];
    }[]>;
    box(slug: string): Promise<{
        productType: "package";
        name: string;
        slug: string;
        games: {
            slot: number;
            name: string;
            description: string;
            imageUrl: string | null;
            rulesVideoUrl: string | null;
            guideText: string | null;
            componentsChecklist: import("@prisma/client/runtime/client").JsonValue;
        }[];
        rulesVideoUrl?: undefined;
        guideText?: undefined;
        componentsChecklist?: undefined;
    } | {
        productType: "strategy_game";
        name: string;
        slug: string;
        rulesVideoUrl: string | null;
        guideText: string | null;
        componentsChecklist: import("@prisma/client/runtime/client").JsonValue;
        games?: undefined;
    }>;
    listAdmin(q: ListAdminProductsQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        totalQuantity: number;
        availableQuantity: number;
        isActive: boolean;
        id: string;
        slug: string;
        name: string;
        productType: ProductType;
        category: {
            name: string;
            slug: string;
        };
        cover: string;
        rentalPrice: number;
        purchasePrice: number;
        ageMin: number;
        playersMin: number;
        playersMax: number;
        playTime: number;
        available: boolean;
        games: {
            slot: number;
            name: string;
        }[];
    }>>;
    findAdmin(id: string): Promise<{
        categoryId: string;
        guideText: string | null;
        componentsChecklist: import("@prisma/client/runtime/client").JsonValue;
        totalQuantity: number;
        availableQuantity: number;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        games: {
            id: string;
            slot: number;
            name: string;
            description: string;
            imageUrl: string | null;
            rulesVideoUrl: string | null;
            guideText: string | null;
            componentsChecklist: import("@prisma/client/runtime/client").JsonValue;
            singlePurchasePrice: number;
        }[];
        id: string;
        slug: string;
        name: string;
        productType: ProductType;
        category: {
            name: string;
            slug: string;
        };
        description: string;
        images: string[];
        rentalPrice: number;
        purchasePrice: number;
        ageMin: number;
        playersMin: number;
        playersMax: number;
        playTime: number;
        available: boolean;
        rulesVideoUrl: string | null;
    }>;
    create(dto: CreateProductDto): Promise<{
        categoryId: string;
        guideText: string | null;
        componentsChecklist: import("@prisma/client/runtime/client").JsonValue;
        totalQuantity: number;
        availableQuantity: number;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        games: {
            id: string;
            slot: number;
            name: string;
            description: string;
            imageUrl: string | null;
            rulesVideoUrl: string | null;
            guideText: string | null;
            componentsChecklist: import("@prisma/client/runtime/client").JsonValue;
            singlePurchasePrice: number;
        }[];
        id: string;
        slug: string;
        name: string;
        productType: ProductType;
        category: {
            name: string;
            slug: string;
        };
        description: string;
        images: string[];
        rentalPrice: number;
        purchasePrice: number;
        ageMin: number;
        playersMin: number;
        playersMax: number;
        playTime: number;
        available: boolean;
        rulesVideoUrl: string | null;
    }>;
    update(id: string, dto: UpdateProductDto): Promise<{
        categoryId: string;
        guideText: string | null;
        componentsChecklist: import("@prisma/client/runtime/client").JsonValue;
        totalQuantity: number;
        availableQuantity: number;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        games: {
            id: string;
            slot: number;
            name: string;
            description: string;
            imageUrl: string | null;
            rulesVideoUrl: string | null;
            guideText: string | null;
            componentsChecklist: import("@prisma/client/runtime/client").JsonValue;
            singlePurchasePrice: number;
        }[];
        id: string;
        slug: string;
        name: string;
        productType: ProductType;
        category: {
            name: string;
            slug: string;
        };
        description: string;
        images: string[];
        rentalPrice: number;
        purchasePrice: number;
        ageMin: number;
        playersMin: number;
        playersMax: number;
        playTime: number;
        available: boolean;
        rulesVideoUrl: string | null;
    }>;
    remove(id: string): Promise<void>;
    private assertShape;
    private assertPlayers;
    private assertCategory;
    private assertSlugFree;
    private uniqueSlug;
}
