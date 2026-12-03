var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SessionService } from './session.service.js';
let JwtAuthGuard = class JwtAuthGuard {
    jwt;
    sessions;
    constructor(jwt, sessions) {
        this.jwt = jwt;
        this.sessions = sessions;
    }
    async canActivate(ctx) {
        const req = ctx.switchToHttp().getRequest();
        const [type, token] = req.headers.authorization?.split(' ') ?? [];
        if (type !== 'Bearer' || !token) {
            throw new UnauthorizedException({ code: 'missing_token', message: 'يلزم تسجيل الدخول' });
        }
        let payload;
        try {
            payload = await this.jwt.verifyAsync(token);
        }
        catch (e) {
            throw new UnauthorizedException(e?.name === 'TokenExpiredError'
                ? { code: 'token_expired', message: 'انتهت صلاحية التوكن' }
                : { code: 'invalid_token', message: 'توكن غير صالح' });
        }
        const s = await this.sessions.validate(payload.sid, payload.sub);
        if (!s)
            throw new UnauthorizedException({ code: 'session_revoked', message: 'انتهت الجلسة' });
        req.user = { id: s.userId, role: s.role, sessionId: s.sessionId };
        return true;
    }
};
JwtAuthGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [JwtService, SessionService])
], JwtAuthGuard);
export { JwtAuthGuard };
//# sourceMappingURL=jwt-auth.guard.js.map