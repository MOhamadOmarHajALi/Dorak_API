import { Transform } from 'class-transformer';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { Governorate } from '../../generated/prisma/enums.js';

const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));

export class ListUsersQuery extends PaginationDto {
  @IsOptional() @IsEnum(Governorate) governorate?: Governorate;
  @IsOptional() @trim() @IsString() @MaxLength(100) q?: string;
}