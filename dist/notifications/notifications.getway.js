var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationsGateway_1;
import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { SessionService } from '../auth/session.service.js';
let NotificationsGateway = NotificationsGateway_1 = class NotificationsGateway {
    jwt;
    sessions;
    log = new Logger(NotificationsGateway_1.name);
    server;
    constructor(jwt, sessions) {
        this.jwt = jwt;
        this.sessions = sessions;
    }
    async handleConnection(client) {
        try {
            const token = client.handshake.auth?.token;
            if (typeof token !== 'string')
                throw new Error('missing token');
            const payload = await this.jwt.verifyAsync(token);
            const s = await this.sessions.validate(payload.sid, payload.sub);
            if (!s)
                throw new Error('invalid session');
            client.join(`user:${s.userId}`);
            client.join(`session:${s.sessionId}`);
        }
        catch {
            client.disconnect(true);
        }
    }
    emitToUser(userId, payload) {
        this.server.to(`user:${userId}`).emit('notification', payload);
    }
    disconnectSession(sessionId) {
        this.server.in(`session:${sessionId}`).disconnectSockets(true);
    }
};
__decorate([
    WebSocketServer(),
    __metadata("design:type", Function)
], NotificationsGateway.prototype, "server", void 0);
NotificationsGateway = NotificationsGateway_1 = __decorate([
    WebSocketGateway({ namespace: '/notifications', cors: { origin: true, credentials: true } }),
    __metadata("design:paramtypes", [JwtService,
        SessionService])
], NotificationsGateway);
export { NotificationsGateway };
//# sourceMappingURL=notifications.getway.js.map