var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AdminBootstrapService_1;
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
<<<<<<< HEAD
import { Prisma } from '../generated/prisma/client.js';
=======
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
let AdminBootstrapService = AdminBootstrapService_1 = class AdminBootstrapService {
    prisma;
    config;
    log = new Logger(AdminBootstrapService_1.name);
    constructor(prisma, config) {
        this.prisma = prisma;
        this.config = config;
    }
    async onApplicationBootstrap() {
<<<<<<< HEAD
        const email = this.config.get('ADMIN_EMAIL')?.trim().toLowerCase();
        const password = this.config.get('ADMIN_PASSWORD');
        if (!email || !password)
            return;
        const phone = this.config.get('ADMIN_PHONE')?.trim() || '+963900000000';
        const existingByEmail = await this.prisma.user.findFirst({
            where: { email, deletedAt: null },
        });
        if (existingByEmail) {
            const passwordMatches = await bcrypt.compare(password, existingByEmail.passwordHash);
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
            this.log.warn(`Skipped creating admin ${email}: phone ${phone} is already in use by user ${existingByPhone.id}`);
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
        }
        catch (err) {
            if (err instanceof Prisma.PrismaClientKnownRequestError &&
                err.code === 'P2002') {
                this.log.warn(`Admin bootstrap hit unique constraint (P2002) for ${email} / ${phone}; skipping crash`);
                return;
            }
            throw err;
        }
=======
        const email = this.config.get('ADMIN_EMAIL')?.toLowerCase();
        const password = this.config.get('ADMIN_PASSWORD');
        if (!email || !password)
            return;
        const exists = await this.prisma.user.findFirst({ where: { email, deletedAt: null } });
        if (exists) {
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
                phone: this.config.get('ADMIN_PHONE') ?? '+963900000000',
                email, governorate: 'Damascus', role: 'admin', passwordHash: await bcrypt.hash(password, 12),
            },
        });
        this.log.log(`Admin Email Created ${email}`);
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
    }
};
AdminBootstrapService = AdminBootstrapService_1 = __decorate([
    Injectable(),
<<<<<<< HEAD
    __metadata("design:paramtypes", [PrismaService,
        ConfigService])
=======
    __metadata("design:paramtypes", [PrismaService, ConfigService])
>>>>>>> a3b2f5582a1d68665d07a95ded667dc8ee54ea1e
], AdminBootstrapService);
export { AdminBootstrapService };
//# sourceMappingURL=admin-bootstrap.service.js.map