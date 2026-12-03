import { Transform } from 'class-transformer';
import {
  IsEnum, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength,
} from 'class-validator';
import { EventStatus, Governorate, RequestType } from '../../generated/prisma/enums.js';
import { PaginationDto } from '../../common/dto/pagination.dto.js';

const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
const YMD = /^\d{4}-\d{2}-\d{2}$/;

export class CreateEventRequestDto {
  @trim() @IsString() @MinLength(2) @MaxLength(160) name: string;
  @IsOptional() @trim() @IsString() @MaxLength(180) organization?: string;
  @IsEnum(RequestType) requestType: RequestType;
  @IsEnum(Governorate) governorate: Governorate;
  @IsInt() @Min(1) @Max(5000) estimatedPeople: number;

  @IsOptional() @Matches(YMD, { message: 'صيغة التاريخ YYYY-MM-DD' })
  requestedDate?: string;

  @trim() @IsString() @MinLength(5) @MaxLength(2000) details: string;
  @trim() @IsString() phone: string;

  /** Honeypot: حقل مخفي في النموذج، يملؤه الروبوتات فقط */
  @IsOptional() @IsString() @MaxLength(200) website?: string;
}

export class ListEventRequestsQuery extends PaginationDto {
  @IsOptional() @IsEnum(EventStatus) status?: EventStatus;
  @IsOptional() @IsEnum(RequestType) type?: RequestType;
  @IsOptional() @IsEnum(Governorate) governorate?: Governorate;
  @IsOptional() @trim() @IsString() @MaxLength(100) q?: string;
  @IsOptional() @Matches(YMD, { message: 'صيغة التاريخ YYYY-MM-DD' }) from?: string;
  @IsOptional() @Matches(YMD, { message: 'صيغة التاريخ YYYY-MM-DD' }) to?: string;
}

export class UpdateEventRequestDto {
  @IsOptional() @IsEnum(EventStatus) status?: EventStatus;
  @IsOptional() @IsString() @MaxLength(2000) adminNotes?: string;   // نص فارغ = مسح الملاحظة
}