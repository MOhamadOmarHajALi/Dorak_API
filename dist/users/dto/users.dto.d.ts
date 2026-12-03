import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { Governorate } from '../../generated/prisma/enums.js';
export declare class ListUsersQuery extends PaginationDto {
    governorate?: Governorate;
    q?: string;
}
