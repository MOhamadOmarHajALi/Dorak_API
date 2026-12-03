var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomBytes } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
const sha256 = (v) => createHash('sha256').update(v).digest('hex');
const DAY = 86_400_000;
const MAX_SESSIONS_PER_USER = 10;
const REUSE_GRACE_MS = 10_000;
const TOUCH_EVERY_MS = 5 * 60_000;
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
        this.idleMs = Number(config.get('SESSION_IDLE_DAYS') ?? 7) * DAY;
        this.absoluteMs = Number(config.get('SESSION_ABSOLUTE_DAYS') ?? 30) * DAY;
    }
    unauth(code, message) {
        return new UnauthorizedException({ code, message });
    }
    newRefresh() { return randomBytes(48).toString('base64url'); }
    sign(userId, sessionId) {
        return this.jwt.signAsync({ sub: userId, sid: sessionId }, { expiresIn: this.accessTtl });
    }
    async create(userId, meta) {
        const refreshToken = this.newRefresh();
        const now = Date.now();
        const session = await this.prisma.$transaction(async (tx) => {
            const s = await tx.session.create({
                data: {
                    userId,
                    refreshHash: sha256(refreshToken),
                    expiresAt: new Date(now + this.idleMs),
                    absoluteExpiresAt: new Date(now + this.absoluteMs),
                    userAgent: meta.userAgent?.slice(0, 255),
                    ip: meta.ip?.slice(0, 64),
                },
            });
            const active = await tx.session.findMany({
                where: { userId, revokedAt: null, expiresAt: { gt: new Date() } },
                orderBy: { lastSeenAt: 'asc' },
                select: { id: true },
            });
            const extra = active.length - MAX_SESSIONS_PER_USER;
            if (extra > 0) {
                await tx.session.updateMany({
                    where: { id: { in: active.slice(0, extra).map((x) => x.id) } },
                    data: { revokedAt: new Date(), revokedReason: 'limit' },
                });
            }
            return s;
        });
        void this.prisma.session
            .deleteMany({ where: { absoluteExpiresAt: { lt: new Date(now - 30 * DAY) } } })
            .catch(() => undefined);
        return { accessToken: await this.sign(userId, session.id), refreshToken, expiresIn: this.accessTtl };
    }
    async validate(sid, sub) {
        const s = await this.prisma.session.findUnique({
            where: { id: sid },
            include: { user: { select: { role: true, deletedAt: true } } },
        });
        const now = new Date();
        if (!s || s.userId !== sub || s.revokedAt || s.user.deletedAt || s.expiresAt <= now || s.absoluteExpiresAt <= now) {
            return null;
        }
        if (now.getTime() - s.lastSeenAt.getTime() > TOUCH_EVERY_MS) {
            void this.prisma.session.update({ where: { id: sid }, data: { lastSeenAt: now } }).catch(() => undefined);
        }
        return { sessionId: s.id, userId: s.userId, role: s.user.role };
    }
    async refresh(raw, meta) {
        const h = sha256(raw);
        const s = await this.prisma.session.findFirst({
            where: { OR: [{ refreshHash: h }, { prevRefreshHash: h }] },
            include: { user: { select: { deletedAt: true } } },
        });
        if (!s)
            throw this.unauth('invalid_refresh_token', 'جلسة غير صالحة');
        if (s.revokedAt)
            throw this.unauth('session_revoked', 'انتهت الجلسة، سجّل الدخول مجدداً');
        if (s.prevRefreshHash === h) {
            if (Date.now() - s.rotatedAt.getTime() < REUSE_GRACE_MS) {
                throw this.unauth('refresh_race', 'أعد المحاولة بآخر توكن محفوظ');
            }
            await this.revoke(s.id, 'reuse_detected');
            throw this.unauth('refresh_token_reused', 'انتهت الجلسة، سجّل الدخول مجدداً');
        }
        const now = new Date();
        if (s.expiresAt <= now || s.absoluteExpiresAt <= now || s.user.deletedAt) {
            throw this.unauth('session_expired', 'انتهت الجلسة، سجّل الدخول مجدداً');
        }
        const next = this.newRefresh();
        const { count } = await this.prisma.session.updateMany({
            where: { id: s.id, refreshHash: h, revokedAt: null },
            data: {
                prevRefreshHash: h,
                refreshHash: sha256(next),
                rotatedAt: now,
                lastSeenAt: now,
                expiresAt: new Date(Math.min(now.getTime() + this.idleMs, s.absoluteExpiresAt.getTime())),
                ip: meta.ip?.slice(0, 64),
                userAgent: meta.userAgent?.slice(0, 255),
            },
        });
        if (count === 0)
            throw this.unauth('refresh_race', 'أعد المحاولة بآخر توكن محفوظ');
        return { accessToken: await this.sign(s.userId, s.id), refreshToken: next, expiresIn: this.accessTtl };
    }
    async revoke(sessionId, reason) {
        await this.prisma.session.updateMany({
            where: { id: sessionId, revokedAt: null },
            data: { revokedAt: new Date(), revokedReason: reason },
        });
    }
    async revokeOwned(userId, sessionId, reason) {
        const { count } = await this.prisma.session.updateMany({
            where: { id: sessionId, userId, revokedAt: null },
            data: { revokedAt: new Date(), revokedReason: reason },
        });
        if (count === 0)
            throw new NotFoundException({ code: 'session_not_found', message: 'الجلسة غير موجودة' });
    }
    async revokeAll(userId, reason, exceptSessionId) {
        await this.prisma.session.updateMany({
            where: { userId, revokedAt: null, ...(exceptSessionId ? { id: { not: exceptSessionId } } : {}) },
            data: { revokedAt: new Date(), revokedReason: reason },
        });
    }
    async list(userId, currentSid) {
        const now = new Date();
        const rows = await this.prisma.session.findMany({
            where: { userId, revokedAt: null, expiresAt: { gt: now }, absoluteExpiresAt: { gt: now } },
            orderBy: { lastSeenAt: 'desc' },
            select: { id: true, userAgent: true, ip: true, createdAt: true, lastSeenAt: true },
        });
        return rows.map((r) => ({ ...r, current: r.id === currentSid }));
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