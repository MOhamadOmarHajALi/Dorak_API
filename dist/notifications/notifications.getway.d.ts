import { JwtService } from '@nestjs/jwt';
import { OnGatewayConnection } from '@nestjs/websockets';
import type { Server, Socket } from 'socket.io';
import { SessionService } from '../auth/session.service.js';
export declare class NotificationsGateway implements OnGatewayConnection {
    private readonly jwt;
    private readonly sessions;
    private readonly log;
    server: Server;
    constructor(jwt: JwtService, sessions: SessionService);
    handleConnection(client: Socket): Promise<void>;
    emitToUser(userId: string, payload: unknown): void;
    disconnectSession(sessionId: string): void;
}
