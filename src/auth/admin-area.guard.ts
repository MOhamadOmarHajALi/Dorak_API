import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { AuthUser, JwtAuthGuard } from './jwt-auth.guard.js';

@Injectable()
export class AdminAreaGuard implements CanActivate {
  constructor(private readonly jwtGuard: JwtAuthGuard) {}

  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest<Request & { user?: AuthUser }>();
    const p = req.path;
    const isAdminArea = p.startsWith('/api/v1/admin/') && p !== '/api/v1/admin/auth/login';
    if (!isAdminArea) return true;

    await this.jwtGuard.canActivate(ctx);               // يرمي 401 إن لم تكن هناك جلسة صالحة
    if (req.user?.role !== 'admin') {
      throw new ForbiddenException({ code: 'forbidden', message: 'غير مصرّح' });
    }
    return true;
  }
}