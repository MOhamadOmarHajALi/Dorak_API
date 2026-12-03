import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Post, Req, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request } from 'express';
import { clientMeta } from '../common/http/client-meta.js';
import { ChangePasswordDto, LoginDto, RefreshDto, RegisterDto } from './dto/auth.dto.js';
import { AuthService } from './auth.service.js';
import { CurrentUser } from './decorators.js';
import * as jwtAuthGuard from './jwt-auth.guard.js';
import { SessionService } from './session.service.js';
import { ApiBearerAuth } from '@nestjs/swagger';

const limit = (n: number) => Throttle({ default: { limit: n, ttl: 60_000 } });

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService, private readonly sessions: SessionService) {}

  @Post('register') @limit(5)
  register(@Body() dto: RegisterDto, @Req() req: Request) {
    return this.auth.register(dto, clientMeta(req));
  }

  @Post('login') @HttpCode(200) @limit(5)
  login(@Body() dto: LoginDto, @Req() req: Request) {
    return this.auth.login(dto.identifier, dto.password, clientMeta(req));
  }

  @Post('refresh') @HttpCode(200) @limit(20)
  refresh(@Body() dto: RefreshDto, @Req() req: Request) {
    return this.sessions.refresh(dto.refreshToken, clientMeta(req));
  }

  @Post('logout') @HttpCode(204) @UseGuards(jwtAuthGuard.JwtAuthGuard)
  async logout(@CurrentUser() u: jwtAuthGuard.AuthUser) {
    await this.sessions.revoke(u.sessionId, 'logout');
  }

  @Post('logout-all') @HttpCode(204) @UseGuards(jwtAuthGuard.JwtAuthGuard)
  async logoutAll(@CurrentUser() u: jwtAuthGuard.AuthUser) {
    await this.sessions.revokeAll(u.id, 'logout_all');
  }

  @Get('me') @UseGuards(jwtAuthGuard.JwtAuthGuard)
  me(@CurrentUser() u: jwtAuthGuard.AuthUser) {
    return this.auth.me(u.id);
  }

  @Post('change-password') @HttpCode(204) @UseGuards(jwtAuthGuard.JwtAuthGuard) @limit(5)
  async changePassword(@CurrentUser() u: jwtAuthGuard.AuthUser, @Body() dto: ChangePasswordDto) {
    await this.auth.changePassword(u.id, u.sessionId, dto.currentPassword, dto.newPassword);
  }

  // ---- الأجهزة النشطة ----
  @Get('sessions') @UseGuards(jwtAuthGuard.JwtAuthGuard)
  list(@CurrentUser() u: jwtAuthGuard.AuthUser) {
    return this.sessions.list(u.id, u.sessionId);
  }

  @Delete('sessions/:id') @HttpCode(204) @UseGuards(jwtAuthGuard.JwtAuthGuard)
  async revoke(@CurrentUser() u: jwtAuthGuard.AuthUser, @Param('id', ParseUUIDPipe) id: string) {
    await this.sessions.revokeOwned(u.id, id, 'logout');
  }
}

@Controller('admin/auth')
export class AdminAuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('login') @HttpCode(200) @limit(5)
  login(@Body() dto: LoginDto, @Req() req: Request) {
    return this.auth.login(dto.identifier, dto.password, clientMeta(req), 'admin');
  }
}