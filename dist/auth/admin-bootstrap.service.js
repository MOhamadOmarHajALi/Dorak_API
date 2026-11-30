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
let AdminBootstrapService = AdminBootstrapService_1 = class AdminBootstrapService {
    prisma;
    config;
    log = new Logger(AdminBootstrapService_1.name);
    constructor(prisma, config) {
        this.prisma = prisma;
        this.config = config;
    }
    async onApplicationBootstrap() {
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
    }
};
AdminBootstrapService = AdminBootstrapService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService, ConfigService])
], AdminBootstrapService);
export { AdminBootstrapService };
//# sourceMappingURL=admin-bootstrap.service.js.map