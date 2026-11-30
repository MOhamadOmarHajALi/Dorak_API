import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AdminBootstrapService implements OnApplicationBootstrap {
  private readonly log = new Logger(AdminBootstrapService.name);

  constructor(private readonly prisma: PrismaService, private readonly config: ConfigService) {}

  async onApplicationBootstrap() {
    try {
      await this.ensureAdmin();
    } catch (e) {
      // never take the API down because of the bootstrap
      this.log.error(`Admin bootstrap failed: ${(e as Error).message}`);
    }
  }

  private async ensureAdmin() {
    const email = this.config.get<string>('ADMIN_EMAIL')?.trim().toLowerCase();
    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (!email || !password) return;
    const phone = this.config.get<string>('ADMIN_PHONE') ?? '+963900000000';

    // match by email, else by the admin phone (e.g. ADMIN_EMAIL was changed)
    const existing =
      (await this.prisma.user.findFirst({ where: { email, deletedAt: null } })) ??
      (await this.prisma.user.findFirst({ where: { phone, deletedAt: null } }));

    if (existing) {
      const same = await bcrypt.compare(password, existing.passwordHash);
      if (!same || existing.role !== 'admin' || existing.email !== email) {
        await this.prisma.user.update({
          where: { id: existing.id },
          data: { email, role: 'admin', passwordHash: await bcrypt.hash(password, 12) },
        });
        this.log.log(`Admin synced ${email}`);
      }
      return;
    }

    await this.prisma.user.create({
      data: {
        firstName: 'Admin', lastName: 'Dorak', dateOfBirth: new Date('1990-01-01'),
        phone, email, governorate: 'Damascus', role: 'admin', passwordHash: await bcrypt.hash(password, 12),
      },
    });
    this.log.log(`Admin Email Created ${email}`);
  }
}
