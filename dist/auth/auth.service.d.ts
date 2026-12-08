import type { ClientMeta } from '../common/http/client-meta.js';
import type { Role, User } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { SessionService } from './session.service.js';
import { RegisterDto } from './dto/auth.dto.js';
export declare const toPublicUser: (user: User) => {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    governorate: import("../generated/prisma/enums.js").Governorate;
    role: Role;
    createdAt: Date;
};
export declare class AuthService {
    private readonly prisma;
    private readonly sessions;
    constructor(prisma: PrismaService, sessions: SessionService);
    register(dto: RegisterDto, meta: ClientMeta): Promise<{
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
            role: Role;
            createdAt: Date;
        };
    }>;
    login(identifier: string, password: string, meta: ClientMeta, requiredRole?: Role): Promise<{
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
            role: Role;
            createdAt: Date;
        };
    }>;
    me(userId: string): Promise<{
        id: string;
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        governorate: import("../generated/prisma/enums.js").Governorate;
        role: Role;
        createdAt: Date;
    }>;
    changePassword(userId: string, currentSid: string, current: string, next: string): Promise<void>;
}
