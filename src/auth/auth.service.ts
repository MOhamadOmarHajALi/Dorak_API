import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import type { ClientMeta } from '../common/http/client-meta.js';
import type { Role, User } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { normalizeSyrianPhone } from '../common/utils/phone.util.js';
import { SessionService } from './session.service.js';
import { RegisterDto } from './dto/auth.dto.js';

const BCRYPT_ROUNDS = 12;
const DUMMY_HASH = bcrypt.hashSync('dummy-password-for-timing', BCRYPT_ROUNDS);

export const toPublicUser = (user: User) => ({
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  phone: user.phone,
  email: user.email,
  governorate: user.governorate,
  role: user.role,
  createdAt: user.createdAt,
});

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly sessions: SessionService,
  ) {}

  async register(dto: RegisterDto, meta: ClientMeta) {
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
      throw new ConflictException(
        existing.phone === phone
          ? { code: 'phone_taken', message: 'رقم الهاتف مسجّل مسبقاً' }
          : { code: 'email_taken', message: 'البريد الإلكتروني مسجّل مسبقاً' },
      );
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
    } catch (e: any) {
      if (e?.code === 'P2002') {
        throw new ConflictException({ code: 'already_registered', message: 'الحساب مسجّل مسبقاً' });
      }
      throw e;
    }
  }

  async login(identifier: string, password: string, meta: ClientMeta, requiredRole?: Role) {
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

  async me(userId: string) {
    const user = await this.prisma.user.findFirst({
      where: { id: userId, deletedAt: null },
    });

    if (!user) {
      throw new UnauthorizedException({ code: 'user_not_found', message: 'الحساب غير موجود' });
    }

    return toPublicUser(user);
  }

  async changePassword(userId: string, currentSid: string, current: string, next: string) {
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
}