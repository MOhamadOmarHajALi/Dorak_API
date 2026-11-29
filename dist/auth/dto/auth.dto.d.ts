import { Governorate } from '../../generated/prisma/enums.js';
export declare class RegisterDto {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    phone: string;
    email: string;
    governorate: Governorate;
    password: string;
}
export declare class LoginDto {
    identifier: string;
    password: string;
}
export declare class RefreshDto {
    refreshToken: string;
}
export declare class ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
}
