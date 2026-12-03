var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import * as openapi from "@nestjs/swagger";
import { Transform } from 'class-transformer';
import { IsDateString, IsEmail, IsEnum, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { Governorate } from '../../generated/prisma/enums.js';
const trim = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
const PASSWORD_RULE = /^(?=.*\p{L})(?=.*\d).+$/u;
export class RegisterDto {
    firstName;
    lastName;
    dateOfBirth;
    phone;
    email;
    governorate;
    password;
    static _OPENAPI_METADATA_FACTORY() {
        return { firstName: { required: true, type: () => String, minLength: 2, maxLength: 100 }, lastName: { required: true, type: () => String, minLength: 2, maxLength: 100 }, dateOfBirth: { required: true, type: () => String }, phone: { required: true, type: () => String }, email: { required: true, type: () => String, maxLength: 255, format: "email" }, governorate: { required: true, enum: ["Aleppo", "Damascus", "Latakia", "Homs"] }, password: { required: true, type: () => String, minLength: 8, maxLength: 64 } };
    }
}
__decorate([
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(100),
    __metadata("design:type", String)
], RegisterDto.prototype, "firstName", void 0);
__decorate([
    trim(),
    IsString(),
    MinLength(2),
    MaxLength(100),
    __metadata("design:type", String)
], RegisterDto.prototype, "lastName", void 0);
__decorate([
    IsDateString(),
    __metadata("design:type", String)
], RegisterDto.prototype, "dateOfBirth", void 0);
__decorate([
    trim(),
    IsString(),
    __metadata("design:type", String)
], RegisterDto.prototype, "phone", void 0);
__decorate([
    trim(),
    IsEmail(),
    MaxLength(255),
    __metadata("design:type", String)
], RegisterDto.prototype, "email", void 0);
__decorate([
    IsEnum(Governorate),
    __metadata("design:type", String)
], RegisterDto.prototype, "governorate", void 0);
__decorate([
    IsString(),
    MinLength(8),
    MaxLength(64),
    Matches(PASSWORD_RULE, { message: 'كلمة المرور يجب أن تحتوي حرفاً ورقماً' }),
    __metadata("design:type", String)
], RegisterDto.prototype, "password", void 0);
export class LoginDto {
    identifier;
    password;
    static _OPENAPI_METADATA_FACTORY() {
        return { identifier: { required: true, type: () => String, minLength: 3 }, password: { required: true, type: () => String, minLength: 1 } };
    }
}
__decorate([
    trim(),
    IsString(),
    MinLength(3),
    __metadata("design:type", String)
], LoginDto.prototype, "identifier", void 0);
__decorate([
    IsString(),
    MinLength(1),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
export class RefreshDto {
    refreshToken;
    static _OPENAPI_METADATA_FACTORY() {
        return { refreshToken: { required: true, type: () => String, minLength: 20, maxLength: 200 } };
    }
}
__decorate([
    IsString(),
    MinLength(20),
    MaxLength(200),
    __metadata("design:type", String)
], RefreshDto.prototype, "refreshToken", void 0);
export class ChangePasswordDto {
    currentPassword;
    newPassword;
    static _OPENAPI_METADATA_FACTORY() {
        return { currentPassword: { required: true, type: () => String }, newPassword: { required: true, type: () => String, minLength: 8, maxLength: 64 } };
    }
}
__decorate([
    IsString(),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "currentPassword", void 0);
__decorate([
    IsString(),
    MinLength(8),
    MaxLength(64),
    Matches(PASSWORD_RULE, { message: 'كلمة المرور يجب أن تحتوي حرفاً ورقماً' }),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "newPassword", void 0);
//# sourceMappingURL=auth.dto.js.map