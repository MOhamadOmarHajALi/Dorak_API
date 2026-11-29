import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard.js';
export declare class AdminAreaGuard implements CanActivate {
    private readonly jwtGuard;
    constructor(jwtGuard: JwtAuthGuard);
    canActivate(ctx: ExecutionContext): Promise<boolean>;
}
