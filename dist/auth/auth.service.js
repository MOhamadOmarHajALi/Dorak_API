var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { normalizeSyrianPhone } from '../common/utils/phone.util.js';
import { SessionService } from './session.service.js';
const BCRYPT_ROUNDS = 12;
const DUMMY_HASH = bcrypt.hashSync('dummy-password-for-timing', BCRYPT_ROUNDS);
export const toPublicUser = (user) => ({
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    email: user.email,
    governorate: user.governorate,
    role: user.role,
    createdAt: user.createdAt,
});
let AuthService = class AuthService {
    prisma;
    sessions;
    constructor(prisma, sessions) {
        this.prisma = prisma;
        this.sessions = sessions;
    }
    async register(dto, meta) {
        const phone = normalizeSyrianPhone(dto.phone);
        if (!phone) {
            throw new BadRequestException({ code: 'invalid_phone', message: 'رقم الهاتف غير صالح (صيغة سورية)' });
        }
        const dob = new Date(dto.dateOfBirth);
        if (dob >= new Date() || dob.getFullYear() < 1900) {
            throw new BadRequestException({ code: 'invalid_dob', message: 'تاريخ الميلاد غير صالح' });
        }
        const email = dto.email.trim().toLowerCase();
        const existing = await this.prisma.user.findFirst({
            where: { deletedAt: null, OR: [{ phone }, { email }] },
            select: { phone: true },
        });
        if (existing) {
            throw new ConflictException(existing.phone === phone
                ? { code: 'phone_taken', message: 'رقم الهاتف مسجّل مسبقاً' }
                : { code: 'email_taken', message: 'البريد الإلكتروني مسجّل مسبقاً' });
        }
        const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);
        try {
            const user = await this.prisma.user.create({
                data: {
                    firstName: dto.firstName,
                    lastName: dto.lastName,
                    dateOfBirth: dob,
                    phone,
                    email,
                    governorate: dto.governorate,
                    passwordHash,
                    role: 'customer',
                },
            });
            const tokens = await this.sessions.create(user.id, meta);
            return { user: toPublicUser(user), ...tokens };
        }
        catch (e) {
            if (e?.code === 'P2002') {
                throw new ConflictException({ code: 'already_registered', message: 'الحساب مسجّل مسبقاً' });
            }
            throw e;
        }
    }
    async login(identifier, password, meta, requiredRole) {
        const cleanId = identifier.trim();
        const where = cleanId.includes('@')
            ? { email: cleanId.toLowerCase() }
            : { phone: normalizeSyrianPhone(cleanId) ?? '__invalid__' };
        const user = await this.prisma.user.findFirst({
            where: { ...where, deletedAt: null },
        });
        const isPasswordValid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
        const isRoleValid = !requiredRole || user?.role === requiredRole;
        if (!user || !isPasswordValid || !isRoleValid) {
            throw new UnauthorizedException({ code: 'invalid_credentials', message: 'بيانات الدخول غير صحيحة' });
        }
        const tokens = await this.sessions.create(user.id, meta);
        return { user: toPublicUser(user), ...tokens };
    }
    async me(userId) {
        const user = await this.prisma.user.findFirst({
            where: { id: userId, deletedAt: null },
        });
        if (!user) {
            throw new UnauthorizedException({ code: 'user_not_found', message: 'الحساب غير موجود' });
        }
        return toPublicUser(user);
    }
    async changePassword(userId, currentSid, current, next) {
        const user = await this.prisma.user.findFirst({
            where: { id: userId, deletedAt: null },
        });
        if (!user || !(await bcrypt.compare(current, user.passwordHash))) {
            throw new UnauthorizedException({ code: 'invalid_credentials', message: 'كلمة المرور الحالية غير صحيحة' });
        }
        if (current === next) {
            throw new BadRequestException({ code: 'same_password', message: 'كلمة المرور الجديدة مطابقة للحالية' });
        }
        await this.prisma.user.update({
            where: { id: userId },
            data: { passwordHash: await bcrypt.hash(next, BCRYPT_ROUNDS) },
        });
        await this.sessions.revokeAll(userId, 'password_changed', currentSid);
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        SessionService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map