var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { GOVERNORATES } from '../common/config/governorates.js';
import { paginated, toSkipTake } from '../common/utils/paginate.js';
import { todayYmdInSyria } from '../common/utils/syria-time.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { DUPLICATE_WINDOW_MS, MAX_DAYS_AHEAD, STATUS_LABEL, allowedNextEvent } from './events.constants.js';
import { normalizeSyrianPhone } from '../common/utils/phone.util.js';
import { NotificationsService } from '../notifications/notifications.service.js';
const NOT_FOUND = { code: 'event_request_not_found', message: 'الطلب غير موجود' };
const toView = (r) => ({
    id: r.id,
    name: r.name,
    organization: r.organization,
    requestType: r.requestType,
    governorate: GOVERNORATES[r.governorate].nameAr,
    governorateKey: r.governorate,
    estimatedPeople: r.estimatedPeople,
    requestedDate: r.requestedDate ? r.requestedDate.toISOString().slice(0, 10) : null,
    details: r.details,
    phone: r.phone,
    status: r.status,
    statusLabel: STATUS_LABEL[r.status],
    allowedNext: allowedNextEvent(r.status).map((s) => ({ status: s, label: STATUS_LABEL[s] })),
    adminNotes: r.adminNotes,
    createdAt: r.createdAt,
});
function parseFutureDate(ymd) {
    const d = new Date(`${ymd}T00:00:00.000Z`);
    const bad = Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== ymd;
    const min = todayYmdInSyria();
    const max = new Date(Date.parse(`${min}T00:00:00.000Z`) + MAX_DAYS_AHEAD * 86_400_000).toISOString().slice(0, 10);
    if (bad || ymd < min || ymd > max) {
        throw new BadRequestException({ code: 'invalid_date', message: 'التاريخ المطلوب غير صالح (من اليوم وحتى سنتين قادمتين)' });
    }
    return d;
}
let EventsService = class EventsService {
    prisma;
    notifications;
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
    }
    async create(dto) {
        if (dto.website)
            return { id: randomUUID(), status: 'new' };
        const phone = normalizeSyrianPhone(dto.phone);
        if (!phone)
            throw new BadRequestException({ code: 'invalid_phone', message: 'رقم الهاتف غير صالح (صيغة سورية)' });
        const organization = dto.organization?.trim() || null;
        if (dto.requestType === 'b2b' && !organization) {
            throw new BadRequestException({ code: 'organization_required', message: 'اسم الجهة مطلوب لطلبات المقاهي والمدارس' });
        }
        const requestedDate = dto.requestedDate ? parseFutureDate(dto.requestedDate) : null;
        const dup = await this.prisma.eventRequest.findFirst({
            where: {
                phone, requestType: dto.requestType, name: dto.name,
                createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
            },
            select: { id: true, status: true },
        });
        if (dup)
            return dup;
        const created = await this.prisma.eventRequest.create({
            data: {
                name: dto.name,
                organization,
                governorate: dto.governorate,
                requestType: dto.requestType,
                estimatedPeople: dto.estimatedPeople,
                requestedDate,
                details: dto.details,
                phone,
            },
            select: {
                id: true,
                status: true,
            },
        });
        void this.notifications.notifyAdmins({
            type: 'ORDER_CREATED',
            title: 'طلب فعالية جديد',
            body: `${dto.name} — ${GOVERNORATES[dto.governorate].nameAr}`,
            data: {
                eventRequestId: created.id,
            },
        });
        return created;
    }
    async listAdmin(q) {
        const where = {
            ...(q.status && { status: q.status }),
            ...(q.type && { requestType: q.type }),
            ...(q.governorate && { governorate: q.governorate }),
            ...((q.from || q.to) && {
                createdAt: {
                    ...(q.from && { gte: new Date(`${q.from}T00:00:00.000Z`) }),
                    ...(q.to && { lte: new Date(`${q.to}T23:59:59.999Z`) }),
                },
            }),
            ...(q.q && {
                OR: [
                    { name: { contains: q.q, mode: 'insensitive' } },
                    { organization: { contains: q.q, mode: 'insensitive' } },
                    { phone: { contains: q.q } },
                ],
            }),
        };
        const [rows, total] = await this.prisma.$transaction([
            this.prisma.eventRequest.findMany({ where, orderBy: { createdAt: 'desc' }, ...toSkipTake(q) }),
            this.prisma.eventRequest.count({ where }),
        ]);
        return paginated(rows.map(toView), total, q);
    }
    async findAdmin(id) {
        const r = await this.prisma.eventRequest.findUnique({ where: { id } });
        if (!r)
            throw new NotFoundException(NOT_FOUND);
        return toView(r);
    }
    async update(id, dto) {
        if (dto.status === undefined && dto.adminNotes === undefined) {
            throw new BadRequestException({ code: 'empty_update', message: 'لا توجد حقول للتعديل' });
        }
        const cur = await this.prisma.eventRequest.findUnique({ where: { id } });
        if (!cur)
            throw new NotFoundException(NOT_FOUND);
        const notes = dto.adminNotes === undefined ? undefined : dto.adminNotes.trim() || null;
        const changeStatus = dto.status !== undefined && dto.status !== cur.status;
        if (changeStatus) {
            const allowed = allowedNextEvent(cur.status);
            if (!allowed.includes(dto.status)) {
                throw new ConflictException({
                    code: 'invalid_transition', message: 'انتقال حالة غير مسموح', details: { from: cur.status, to: dto.status, allowed },
                });
            }
            const { count } = await this.prisma.eventRequest.updateMany({
                where: { id, status: cur.status },
                data: { status: dto.status, ...(notes !== undefined && { adminNotes: notes }) },
            });
            if (count === 0)
                throw new ConflictException({ code: 'status_changed', message: 'تغيّرت حالة الطلب، أعد المحاولة' });
        }
        else if (notes !== undefined) {
            await this.prisma.eventRequest.update({ where: { id }, data: { adminNotes: notes } });
        }
        return this.findAdmin(id);
    }
    async remove(id) {
        try {
            await this.prisma.eventRequest.delete({ where: { id } });
        }
        catch (e) {
            if (e?.code === 'P2025')
                throw new NotFoundException(NOT_FOUND);
            throw e;
        }
    }
};
EventsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        NotificationsService])
], EventsService);
export { EventsService };
//# sourceMappingURL=events.service.js.map