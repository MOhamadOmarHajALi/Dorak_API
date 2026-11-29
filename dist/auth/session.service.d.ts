import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { ClientMeta } from '../common/http/client-meta.js';
import { PrismaService } from '../prisma/prisma.service.js';
export interface JwtPayload {
    sub: string;
    sid: string;
}
export interface TokenPair {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}
export type RevokeReason = 'logout' | 'logout_all' | 'password_changed' | 'reuse_detected' | 'admin' | 'limit';
export declare class SessionService {
    private readonly prisma;
    private readonly jwt;
    private readonly accessTtl;
    private readonly idleMs;
    private readonly absoluteMs;
    constructor(prisma: PrismaService, jwt: JwtService, config: ConfigService);
    private unauth;
    private newRefresh;
    private sign;
    create(userId: string, meta: ClientMeta): Promise<TokenPair>;
    validate(sid: string, sub: string): Promise<{
        sessionId: string;
        userId: string;
        role: import("../generated/prisma/enums.js").Role;
    } | null>;
    refresh(raw: string, meta: ClientMeta): Promise<TokenPair>;
    revoke(sessionId: string, reason: RevokeReason): Promise<void>;
    revokeOwned(userId: string, sessionId: string, reason: RevokeReason): Promise<void>;
    revokeAll(userId: string, reason: RevokeReason, exceptSessionId?: string): Promise<void>;
    list(userId: string, currentSid: string): Promise<{
        current: boolean;
        id: string;
        createdAt: Date;
        lastSeenAt: Date;
        userAgent: string | null;
        ip: string | null;
    }[]>;
}
