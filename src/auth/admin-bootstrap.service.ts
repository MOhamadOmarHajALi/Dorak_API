import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class AdminBootstrapService implements OnApplicationBootstrap {
  private readonly log = new Logger(AdminBootstrapService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    const email = this.config.get<string>('ADMIN_EMAIL')?.trim().toLowerCase();
    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (!email || !password) return;

    const phone =
      this.config.get<string>('ADMIN_PHONE')?.trim() || '+963900000000';

    const existingByEmail = await this.prisma.user.findFirst({
      where: { email, deletedAt: null },
    });

    if (existingByEmail) {
      const passwordMatches = await bcrypt.compare(
        password,
        existingByEmail.passwordHash,
      );
      if (!passwordMatches || existingByEmail.role !== 'admin') {
        await this.prisma.user.update({
          where: { id: existingByEmail.id },
          data: {
            passwordHash: await bcrypt.hash(password, 12),
            role: 'admin',
          },
        });
        this.log.log(`Admin credentials synced for ${email}`);
      }
      return;
    }

    const existingByPhone = await this.prisma.user.findFirst({
      where: { phone },
    });

    if (existingByPhone) {
      this.log.warn(
        `Skipped creating admin ${email}: phone ${phone} is already in use by user ${existingByPhone.id}`,
      );
      return;
    }

    try {
      await this.prisma.user.create({
        data: {
          firstName: 'Admin',
          lastName: 'Dorak',
          dateOfBirth: new Date('1990-01-01'),
          phone,
          email,
          governorate: 'Damascus',
          role: 'admin',
          passwordHash: await bcrypt.hash(password, 12),
        },
      });
      this.log.log(`Admin Email Created ${email}`);
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        this.log.warn(
          `Admin bootstrap hit unique constraint (P2002) for ${email} / ${phone}; skipping crash`,
        );
        return;
      }
      throw err;
    }
  }
}