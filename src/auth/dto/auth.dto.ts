import { Transform } from 'class-transformer';
import { IsDateString, IsEmail, IsEnum, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { Governorate } from '../../generated/prisma/enums.js';

const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
const PASSWORD_RULE = /^(?=.*\p{L})(?=.*\d).+$/u;

export class RegisterDto {
  @trim() @IsString() @MinLength(2) @MaxLength(100) firstName: string;
  @trim() @IsString() @MinLength(2) @MaxLength(100) lastName: string;
  @IsDateString() dateOfBirth: string;
  @trim() @IsString() phone: string;
  @trim() @IsEmail() @MaxLength(255) email: string;
  @IsEnum(Governorate) governorate: Governorate;

  @IsString() @MinLength(8) @MaxLength(64)
  @Matches(PASSWORD_RULE, { message: 'كلمة المرور يجب أن تحتوي حرفاً ورقماً' })
  password: string;
}

export class LoginDto {
  @trim() @IsString() @MinLength(3) identifier: string;   // هاتف أو بريد
  @IsString() @MinLength(1) password: string;
}

export class RefreshDto {
  @IsString() @MinLength(20) @MaxLength(200) refreshToken: string;
}

export class ChangePasswordDto {
  @IsString() currentPassword: string;

  @IsString() @MinLength(8) @MaxLength(64)
  @Matches(PASSWORD_RULE, { message: 'كلمة المرور يجب أن تحتوي حرفاً ورقماً' })
  newPassword: string;
}