import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import type { Role } from '../generated/prisma/client.js';
import { JwtPayload, SessionService } from './session.service.js';

export interface AuthUser { id: string; role: Role; sessionId: string }

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService, private readonly sessions: SessionService) {}

  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest<Request & { user?: AuthUser }>();
    const [type, token] = req.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException({ code: 'missing_token', message: 'يلزم تسجيل الدخول' });
    }

    let payload: JwtPayload;
    try {
      payload = await this.jwt.verifyAsync<JwtPayload>(token);
    } catch (e: any) {
      throw new UnauthorizedException(
        e?.name === 'TokenExpiredError'
          ? { code: 'token_expired', message: 'انتهت صلاحية التوكن' }     // الواجهة تجدّد
          : { code: 'invalid_token', message: 'توكن غير صالح' },
      );
    }

    const s = await this.sessions.validate(payload.sid, payload.sub);
    if (!s) throw new UnauthorizedException({ code: 'session_revoked', message: 'انتهت الجلسة' }); // الواجهة تذهب للدخول

    req.user = { id: s.userId, role: s.role, sessionId: s.sessionId };
    return true;
  }
}