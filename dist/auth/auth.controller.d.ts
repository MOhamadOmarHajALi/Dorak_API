import type { Request } from 'express';
import { ChangePasswordDto, LoginDto, RefreshDto, RegisterDto } from './dto/auth.dto.js';
import { AuthService } from './auth.service.js';
import * as jwtAuthGuard from './jwt-auth.guard.js';
import { SessionService } from './session.service.js';
export declare class AuthController {
    private readonly auth;
    private readonly sessions;
    constructor(auth: AuthService, sessions: SessionService);
    register(dto: RegisterDto, req: Request): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresIn: number;
        user: {
            id: string;
            firstName: string;
            lastName: string;
            phone: string;
            email: string;
            governorate: import("../generated/prisma/enums.js").Governorate;
            role: import("../generated/prisma/enums.js").Role;
            createdAt: Date;
        };
    }>;
    login(dto: LoginDto, req: Request): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresIn: number;
        user: {
            id: string;
            firstName: string;
            lastName: string;
            phone: string;
            email: string;
            governorate: import("../generated/prisma/enums.js").Governorate;
            role: import("../generated/prisma/enums.js").Role;
            createdAt: Date;
        };
    }>;
    refresh(dto: RefreshDto, req: Request): Promise<import("./session.service.js").TokenPair>;
    logout(u: jwtAuthGuard.AuthUser): Promise<void>;
    logoutAll(u: jwtAuthGuard.AuthUser): Promise<void>;
    me(u: jwtAuthGuard.AuthUser): Promise<{
        id: string;
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        governorate: import("../generated/prisma/enums.js").Governorate;
        role: import("../generated/prisma/enums.js").Role;
        createdAt: Date;
    }>;
    changePassword(u: jwtAuthGuard.AuthUser, dto: ChangePasswordDto): Promise<void>;
    list(u: jwtAuthGuard.AuthUser): Promise<{
        current: boolean;
        id: string;
        createdAt: Date;
        lastSeenAt: Date;
        userAgent: string | null;
        ip: string | null;
    }[]>;
    revoke(u: jwtAuthGuard.AuthUser, id: string): Promise<void>;
}
export declare class AdminAuthController {
    private readonly auth;
    constructor(auth: AuthService);
    login(dto: LoginDto, req: Request): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresIn: number;
        user: {
            id: string;
            firstName: string;
            lastName: string;
            phone: string;
            email: string;
            governorate: import("../generated/prisma/enums.js").Governorate;
            role: import("../generated/prisma/enums.js").Role;
            createdAt: Date;
        };
    }>;
}
