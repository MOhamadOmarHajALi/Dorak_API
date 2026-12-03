import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomBytes } from 'node:crypto';
import type { ClientMeta } from '../common/http/client-meta.js';
import { PrismaService } from '../prisma/prisma.service.js';

export interface JwtPayload { sub: string; sid: string }
export interface TokenPair { accessToken: string; refreshToken: string; expiresIn: number }
export type RevokeReason = 'logout' | 'logout_all' | 'password_changed' | 'reuse_detected' | 'admin' | 'limit';

const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');
const DAY = 86_400_000;
const MAX_SESSIONS_PER_USER = 10;
const REUSE_GRACE_MS = 10_000;        // مهلة تسامح لطلبي تجديد متزامنين
const TOUCH_EVERY_MS = 5 * 60_000;    // نكتب lastSeenAt كل 5 دقائق كحد أقصى

@Injectable()
export class SessionService {
  private readonly accessTtl: number;
  private readonly idleMs: number;
  private readonly absoluteMs: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    config: ConfigService,
  ) {
    this.accessTtl = Number(config.get('ACCESS_TTL_SECONDS') ?? 900);
    this.idleMs = Number(config.get('SESSION_IDLE_DAYS') ?? 7) * DAY;
    this.absoluteMs = Number(config.get('SESSION_ABSOLUTE_DAYS') ?? 30) * DAY;
  }

  private unauth(code: string, message: string) {
    return new UnauthorizedException({ code, message });
  }
  private newRefresh() { return randomBytes(48).toString('base64url'); }
  private sign(userId: string, sessionId: string) {
    return this.jwt.signAsync({ sub: userId, sid: sessionId } satisfies JwtPayload, { expiresIn: this.accessTtl });
  }

  /** جلسة جديدة عند كل دخول أو تسجيل (تمنع Session Fixation) مع حد أقصى للأجهزة */
  async create(userId: string, meta: ClientMeta): Promise<TokenPair> {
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

    // تنظيف انتهازي للجلسات القديمة جداً
    void this.prisma.session
      .deleteMany({ where: { absoluteExpiresAt: { lt: new Date(now - 30 * DAY) } } })
      .catch(() => undefined);

    return { accessToken: await this.sign(userId, session.id), refreshToken, expiresIn: this.accessTtl };
  }

  /** يستدعيه الحارس عند كل طلب: يعيد null إن كانت الجلسة غير صالحة */
  async validate(sid: string, sub: string) {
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

  /** تجديد مع تدوير داخل الصف نفسه وكشف إعادة الاستخدام */
  async refresh(raw: string, meta: ClientMeta): Promise<TokenPair> {
    const h = sha256(raw);
    const s = await this.prisma.session.findFirst({
      where: { OR: [{ refreshHash: h }, { prevRefreshHash: h }] },
      include: { user: { select: { deletedAt: true } } },
    });
    if (!s) throw this.unauth('invalid_refresh_token', 'جلسة غير صالحة');
    if (s.revokedAt) throw this.unauth('session_revoked', 'انتهت الجلسة، سجّل الدخول مجدداً');

    if (s.prevRefreshHash === h) {                       // توكن قديم أُعيد استخدامه
      if (Date.now() - s.rotatedAt.getTime() < REUSE_GRACE_MS) {
        throw this.unauth('refresh_race', 'أعد المحاولة بآخر توكن محفوظ');
      }
      await this.revoke(s.id, 'reuse_detected');         // احتمال سرقة ← إنهاء الجلسة
      throw this.unauth('refresh_token_reused', 'انتهت الجلسة، سجّل الدخول مجدداً');
    }

    const now = new Date();
    if (s.expiresAt <= now || s.absoluteExpiresAt <= now || s.user.deletedAt) {
      throw this.unauth('session_expired', 'انتهت الجلسة، سجّل الدخول مجدداً');
    }

    const next = this.newRefresh();
    const { count } = await this.prisma.session.updateMany({
      where: { id: s.id, refreshHash: h, revokedAt: null },   // حارس ضد التزامن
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
    if (count === 0) throw this.unauth('refresh_race', 'أعد المحاولة بآخر توكن محفوظ');

    return { accessToken: await this.sign(s.userId, s.id), refreshToken: next, expiresIn: this.accessTtl };
  }

  async revoke(sessionId: string, reason: RevokeReason) {
    await this.prisma.session.updateMany({
      where: { id: sessionId, revokedAt: null },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  /** إنهاء جلسة يملكها المستخدم (للأجهزة النشطة) */
  async revokeOwned(userId: string, sessionId: string, reason: RevokeReason) {
    const { count } = await this.prisma.session.updateMany({
      where: { id: sessionId, userId, revokedAt: null },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
    if (count === 0) throw new NotFoundException({ code: 'session_not_found', message: 'الجلسة غير موجودة' });
  }

  /** كل جلسات المستخدم، مع إمكانية استثناء الحالية */
  async revokeAll(userId: string, reason: RevokeReason, exceptSessionId?: string) {
    await this.prisma.session.updateMany({
      where: { userId, revokedAt: null, ...(exceptSessionId ? { id: { not: exceptSessionId } } : {}) },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  async list(userId: string, currentSid: string) {
    const now = new Date();
    const rows = await this.prisma.session.findMany({
      where: { userId, revokedAt: null, expiresAt: { gt: now }, absoluteExpiresAt: { gt: now } },
      orderBy: { lastSeenAt: 'desc' },
      select: { id: true, userAgent: true, ip: true, createdAt: true, lastSeenAt: true },
    });
    return rows.map((r) => ({ ...r, current: r.id === currentSid }));
  }
}