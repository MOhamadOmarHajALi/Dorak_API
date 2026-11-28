import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AdminBootstrapService } from './admin-bootstrap.service.js';
import { AdminAuthController, AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';
import { RolesGuard } from './roles.guard.js';
import { SessionService } from './session.service.js';

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      global: true,
      inject: [ConfigService],
      useFactory: (c: ConfigService) => ({
        secret: c.getOrThrow<string>('JWT_ACCESS_SECRET'),
        signOptions: { expiresIn: Number(c.get('ACCESS_TTL_SECONDS') ?? 900) },
      }),
    }),
  ],
  controllers: [AuthController, AdminAuthController],
  providers: [AuthService, SessionService, JwtAuthGuard, RolesGuard, AdminBootstrapService],
  exports: [AuthService, SessionService, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}