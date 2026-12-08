import { Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';
import { JwtPayload, SessionService } from '../auth/session.service.js';

@WebSocketGateway({ namespace: '/notifications', cors: { origin: true, credentials: true } })
export class NotificationsGateway implements OnGatewayConnection {
  private readonly log = new Logger(NotificationsGateway.name);

  @WebSocketServer() server: Server;

  constructor(
    private readonly jwt: JwtService,
    private readonly sessions: SessionService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth?.token;
      if (typeof token !== 'string') throw new Error('missing token');

      const payload = await this.jwt.verifyAsync<JwtPayload>(token);
      const s = await this.sessions.validate(payload.sid, payload.sub);
      if (!s) throw new Error('invalid session');

      client.join(`user:${s.userId}`);
      client.join(`session:${s.sessionId}`);
    } catch {
      client.disconnect(true);
    }
  }

  emitToUser(userId: string, payload: unknown) {
    this.server.to(`user:${userId}`).emit('notification', payload);
  }

  /** لقطع اتصال جلسة أُلغيت (استدعِها من logout إن أردت) */
  disconnectSession(sessionId: string) {
    this.server.in(`session:${sessionId}`).disconnectSockets(true);
  }
}