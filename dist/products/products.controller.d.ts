import { CreateProductDto, ListAdminProductsQuery, ListProductsQuery, UpdateProductDto } from './dto/products.dto.js';
import { ProductsService } from './products.service.js';
export declare class PublicProductsController {
    private readonly products;
    constructor(products: ProductsService);
    list(q: ListProductsQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        id: string;
        slug: string;
        name: string;
        productType: import("../generated/prisma/enums.js").ProductType;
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
    alternatives(id: string): Promise<{
        id: string;
        slug: string;
        name: string;
        productType: import("../generated/prisma/enums.js").ProductType;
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
    detail(slug: string): Promise<{
        id: string;
        slug: string;
        name: string;
        productType: import("../generated/prisma/enums.js").ProductType;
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
}
export declare class BoxController {
    private readonly products;
    constructor(products: ProductsService);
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
}
export declare class AdminProductsController {
    private readonly products;
    constructor(products: ProductsService);
    list(q: ListAdminProductsQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        totalQuantity: number;
        availableQuantity: number;
        isActive: boolean;
        id: string;
        slug: string;
        name: string;
        productType: import("../generated/prisma/enums.js").ProductType;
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
    one(id: string): Promise<{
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
        productType: import("../generated/prisma/enums.js").ProductType;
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
        productType: import("../generated/prisma/enums.js").ProductType;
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
        productType: import("../generated/prisma/enums.js").ProductType;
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
}
