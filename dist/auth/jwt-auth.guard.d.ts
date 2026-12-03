import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Role } from '../generated/prisma/client.js';
import { SessionService } from './session.service.js';
export interface AuthUser {
    id: string;
    role: Role;
    sessionId: string;
}
export declare class JwtAuthGuard implements CanActivate {
    private readonly jwt;
    private readonly sessions;
    constructor(jwt: JwtService, sessions: SessionService);
    canActivate(ctx: ExecutionContext): Promise<boolean>;
}
