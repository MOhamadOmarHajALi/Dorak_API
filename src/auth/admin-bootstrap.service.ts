import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AdminBootstrapService implements OnApplicationBootstrap {
  private readonly log = new Logger(AdminBootstrapService.name);

  constructor(private readonly prisma: PrismaService, private readonly config: ConfigService) {}

  async onApplicationBootstrap() {
    const email = this.config.get<string>('ADMIN_EMAIL')?.toLowerCase();
    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (!email || !password) return;

    const exists = await this.prisma.user.findFirst({ where: { email, deletedAt: null } });
       if (exists) {
      // keep the admin password in sync with ADMIN_PASSWORD (also restores the admin role)
      if (!(await bcrypt.compare(password, exists.passwordHash)) || exists.role !== 'admin') {
        await this.prisma.user.update({
          where: { id: exists.id },
          data: { passwordHash: await bcrypt.hash(password, 12), role: 'admin' },
        });
        this.log.log(`Admin password synced for ${email}`);
      }
      return;
    }

    await this.prisma.user.create({
      data: {
        firstName: 'Admin', lastName: 'Dorak', dateOfBirth: new Date('1990-01-01'),
        phone: this.config.get<string>('ADMIN_PHONE') ?? '+963900000000',
        email, governorate: 'Damascus', role: 'admin', passwordHash: await bcrypt.hash(password, 12),
      },
    });
    this.log.log(`Admin Email Created ${email}`);
  }
}