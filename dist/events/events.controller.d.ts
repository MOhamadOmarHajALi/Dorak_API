import { CreateEventRequestDto, ListEventRequestsQuery, UpdateEventRequestDto } from './dto/events.dto.js';
import { EventsService } from './events.service.js';
export declare class PublicEventsController {
    private readonly events;
    constructor(events: EventsService);
    create(dto: CreateEventRequestDto): Promise<{
        id: string;
        status: import("../generated/prisma/enums.js").EventStatus;
    }>;
}
export declare class AdminEventsController {
    private readonly events;
    constructor(events: EventsService);
    list(q: ListEventRequestsQuery): Promise<import("../common/utils/paginate.js").Paginated<{
        id: string;
        name: string;
        organization: string | null;
        requestType: import("../generated/prisma/enums.js").RequestType;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        governorateKey: import("../generated/prisma/enums.js").Governorate;
        estimatedPeople: number;
        requestedDate: string | null;
        details: string;
        phone: string;
        status: import("../generated/prisma/enums.js").EventStatus;
        statusLabel: string;
        allowedNext: {
            status: import("../generated/prisma/enums.js").EventStatus;
            label: string;
        }[];
        adminNotes: string | null;
        createdAt: Date;
    }>>;
    one(id: string): Promise<{
        id: string;
        name: string;
        organization: string | null;
        requestType: import("../generated/prisma/enums.js").RequestType;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        governorateKey: import("../generated/prisma/enums.js").Governorate;
        estimatedPeople: number;
        requestedDate: string | null;
        details: string;
        phone: string;
        status: import("../generated/prisma/enums.js").EventStatus;
        statusLabel: string;
        allowedNext: {
            status: import("../generated/prisma/enums.js").EventStatus;
            label: string;
        }[];
        adminNotes: string | null;
        createdAt: Date;
    }>;
    update(id: string, dto: UpdateEventRequestDto): Promise<{
        id: string;
        name: string;
        organization: string | null;
        requestType: import("../generated/prisma/enums.js").RequestType;
        governorate: "حلب" | "دمشق" | "اللاذقية" | "حمص";
        governorateKey: import("../generated/prisma/enums.js").Governorate;
        estimatedPeople: number;
        requestedDate: string | null;
        details: string;
        phone: string;
        status: import("../generated/prisma/enums.js").EventStatus;
        statusLabel: string;
        allowedNext: {
            status: import("../generated/prisma/enums.js").EventStatus;
            label: string;
        }[];
        adminNotes: string | null;
        createdAt: Date;
    }>;
    remove(id: string): Promise<void>;
}
