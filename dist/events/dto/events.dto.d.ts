import { EventStatus, Governorate, RequestType } from '../../generated/prisma/enums.js';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
export declare class CreateEventRequestDto {
    name: string;
    organization?: string;
    requestType: RequestType;
    governorate: Governorate;
    estimatedPeople: number;
    requestedDate?: string;
    details: string;
    phone: string;
    website?: string;
}
export declare class ListEventRequestsQuery extends PaginationDto {
    status?: EventStatus;
    type?: RequestType;
    governorate?: Governorate;
    q?: string;
    from?: string;
    to?: string;
}
export declare class UpdateEventRequestDto {
    status?: EventStatus;
    adminNotes?: string;
}
