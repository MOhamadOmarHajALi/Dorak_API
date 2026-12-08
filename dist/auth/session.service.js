var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException, UnauthorizedException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomBytes } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_SESSIONS = 10;
const REFRESH_GRACE_MS = 10_000;
const LAST_SEEN_THROTTLE_MS = 5 * 60 * 1000;
let SessionService = class SessionService {
    prisma;
    jwt;
    accessTtl;
    idleMs;
    absoluteMs;
    constructor(prisma, jwt, config) {
        this.prisma = prisma;
        this.jwt = jwt;
        this.accessTtl = Number(config.get('ACCESS_TTL_SECONDS') ?? 900);
        this.idleMs =
            Number(config.get('SESSION_IDLE_DAYS') ?? 7) * DAY_MS;
        this.absoluteMs =
            Number(config.get('SESSION_ABSOLUTE_DAYS') ?? 30) * DAY_MS;
    }
    async create(userId, meta) {
        const refreshToken = randomBytes(48).toString('base64url');
        const now = new Date();
        const nowMs = now.getTime();
        const session = await this.prisma.$transaction(async (tx) => {
            const created = await tx.session.create({
                data: {
                    userId,
                    refreshHash: this.hashToken(refreshToken),
                    expiresAt: new Date(nowMs + this.idleMs),
                    absoluteExpiresAt: new Date(nowMs + this.absoluteMs),
                    userAgent: meta.userAgent?.slice(0, 255),
                    ip: meta.ip?.slice(0, 64),
                },
            });
            const sessions = await tx.session.findMany({
                where: {
                    userId,
                    revokedAt: null,
                    expiresAt: { gt: now },
                },
                orderBy: {
                    lastSeenAt: 'asc',
                },
                select: {
                    id: true,
                },
            });
            const extraCount = sessions.length - MAX_SESSIONS;
            if (extraCount > 0) {
                const oldSessions = sessions
                    .slice(0, extraCount)
                    .map((session) => session.id);
                await tx.session.updateMany({
                    where: {
                        id: { in: oldSessions },
                    },
                    data: {
                        revokedAt: now,
                        revokedReason: 'limit',
                    },
                });
            }
            return created;
        });
        void this.prisma.session
            .deleteMany({
            where: {
                absoluteExpiresAt: {
                    lt: new Date(nowMs - 30 * DAY_MS),
                },
            },
        })
            .catch(() => undefined);
        return this.buildTokenPair(userId, session.id, refreshToken);
    }
    async validate(sid, sub) {
        const session = await this.prisma.session.findUnique({
            where: { id: sid },
            include: {
                user: {
                    select: {
                        role: true,
                        deletedAt: true,
                    },
                },
            },
        });
        if (!session)
            return null;
        const now = new Date();
        const expired = session.expiresAt <= now ||
            session.absoluteExpiresAt <= now;
        if (session.userId !== sub ||
            session.revokedAt ||
            session.user.deletedAt ||
            expired) {
            return null;
        }
        const shouldUpdate = now.getTime() - session.lastSeenAt.getTime() >
            LAST_SEEN_THROTTLE_MS;
        if (shouldUpdate) {
            void this.prisma.session
                .update({
                where: { id: sid },
                data: { lastSeenAt: now },
            })
                .catch(() => undefined);
        }
        return {
            sessionId: session.id,
            userId: session.userId,
            role: session.user.role,
        };
    }
    async refresh(rawToken, meta) {
        const tokenHash = this.hashToken(rawToken);
        const session = await this.prisma.session.findFirst({
            where: {
                OR: [
                    { refreshHash: tokenHash },
                    { prevRefreshHash: tokenHash },
                ],
            },
            include: {
                user: {
                    select: {
                        deletedAt: true,
                    },
                },
            },
        });
        if (!session) {
            throw new UnauthorizedException({
                code: 'invalid_refresh_token',
                message: 'جلسة غير صالحة',
            });
        }
        if (session.revokedAt) {
            throw new UnauthorizedException({
                code: 'session_revoked',
                message: 'انتهت الجلسة، سجّل الدخول مجدداً',
            });
        }
        if (session.prevRefreshHash === tokenHash) {
            const recentlyRotated = Date.now() - session.rotatedAt.getTime() < REFRESH_GRACE_MS;
            if (recentlyRotated) {
                throw new UnauthorizedException({
                    code: 'refresh_race',
                    message: 'أعد المحاولة بآخر توكن محفوظ',
                });
            }
            await this.revoke(session.id, 'reuse_detected');
            throw new UnauthorizedException({
                code: 'refresh_token_reused',
                message: 'انتهت الجلسة، سجّل الدخول مجدداً',
            });
        }
        const now = new Date();
        if (session.expiresAt <= now ||
            session.absoluteExpiresAt <= now ||
            session.user.deletedAt) {
            throw new UnauthorizedException({
                code: 'session_expired',
                message: 'انتهت الجلسة، سجّل الدخول مجدداً',
            });
        }
        const nextRefreshToken = randomBytes(48).toString('base64url');
        const nextExpiry = Math.min(now.getTime() + this.idleMs, session.absoluteExpiresAt.getTime());
        const { count } = await this.prisma.session.updateMany({
            where: {
                id: session.id,
                refreshHash: tokenHash,
                revokedAt: null,
            },
            data: {
                prevRefreshHash: tokenHash,
                refreshHash: this.hashToken(nextRefreshToken),
                rotatedAt: now,
                lastSeenAt: now,
                expiresAt: new Date(nextExpiry),
                ip: meta.ip?.slice(0, 64),
                userAgent: meta.userAgent?.slice(0, 255),
            },
        });
        if (count === 0) {
            throw new UnauthorizedException({
                code: 'refresh_race',
                message: 'أعد المحاولة بآخر توكن محفوظ',
            });
        }
        return this.buildTokenPair(session.userId, session.id, nextRefreshToken);
    }
    async revoke(sessionId, reason) {
        await this.prisma.session.updateMany({
            where: {
                id: sessionId,
                revokedAt: null,
            },
            data: {
                revokedAt: new Date(),
                revokedReason: reason,
            },
        });
    }
    async revokeOwned(userId, sessionId, reason) {
        const { count } = await this.prisma.session.updateMany({
            where: {
                id: sessionId,
                userId,
                revokedAt: null,
            },
            data: {
                revokedAt: new Date(),
                revokedReason: reason,
            },
        });
        if (count === 0) {
            throw new NotFoundException({
                code: 'session_not_found',
                message: 'الجلسة غير موجودة',
            });
        }
    }
    async revokeAll(userId, reason, exceptSessionId) {
        await this.prisma.session.updateMany({
            where: {
                userId,
                revokedAt: null,
                ...(exceptSessionId
                    ? { id: { not: exceptSessionId } }
                    : {}),
            },
            data: {
                revokedAt: new Date(),
                revokedReason: reason,
            },
        });
    }
    async list(userId, currentSid) {
        const now = new Date();
        const sessions = await this.prisma.session.findMany({
            where: {
                userId,
                revokedAt: null,
                expiresAt: { gt: now },
                absoluteExpiresAt: { gt: now },
            },
            orderBy: {
                lastSeenAt: 'desc',
            },
            select: {
                id: true,
                userAgent: true,
                ip: true,
                createdAt: true,
                lastSeenAt: true,
            },
        });
        return sessions.map((session) => ({
            ...session,
            current: session.id === currentSid,
        }));
    }
    hashToken(token) {
        return createHash('sha256')
            .update(token)
            .digest('hex');
    }
    async buildTokenPair(userId, sessionId, refreshToken) {
        const payload = {
            sub: userId,
            sid: sessionId,
        };
        const accessToken = await this.jwt.signAsync(payload, {
            expiresIn: this.accessTtl,
        });
        return {
            accessToken,
            refreshToken,
            expiresIn: this.accessTtl,
        };
    }
};
SessionService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        JwtService,
        ConfigService])
], SessionService);
export { SessionService };
//# sourceMappingURL=session.service.js.map