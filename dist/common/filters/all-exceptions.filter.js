var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Catch, HttpException, Logger } from '@nestjs/common';
const CODES = {
    400: 'bad_request', 401: 'unauthorized', 403: 'forbidden', 404: 'not_found',
    409: 'conflict', 413: 'payload_too_large', 422: 'unprocessable', 429: 'too_many_requests',
};
const MESSAGES = {
    400: 'طلب غير صالح', 401: 'يلزم تسجيل الدخول', 403: 'غير مصرّح', 404: 'العنصر غير موجود',
    409: 'تعارض مع الحالة الحالية', 413: 'حجم الطلب كبير جداً', 422: 'بيانات غير قابلة للمعالجة',
    429: 'محاولات كثيرة، حاول لاحقاً', 500: 'حدث خطأ غير متوقع',
};
const isDefaultEnglish = (m) => /^(Bad Request|Unauthorized|Forbidden|Not Found|Conflict|Too Many Requests|Internal Server Error|Payload Too Large|Unprocessable Entity)$/.test(m) ||
    m.startsWith('Cannot ') || m.startsWith('ThrottlerException');
let AllExceptionsFilter = class AllExceptionsFilter {
    log = new Logger('Exceptions');
    catch(exception, host) {
        const http = host.switchToHttp();
        const res = http.getResponse();
        const req = http.getRequest();
        const n = this.normalize(exception);
        if (n.status >= 500) {
            this.log.error(`${req.method} ${req.originalUrl}`, exception instanceof Error ? exception.stack : String(exception));
        }
        res.status(n.status).json({
            statusCode: n.status,
            code: n.code,
            message: n.message,
            ...(n.details !== undefined ? { details: n.details } : {}),
            path: req.originalUrl,
            timestamp: new Date().toISOString(),
        });
    }
    normalize(e) {
        if (e instanceof HttpException) {
            const status = e.getStatus();
            const r = e.getResponse();
            const o = typeof r === 'string' ? { message: r } : r;
            const { code, message, details, statusCode, error, ...rest } = o;
            if (Array.isArray(message)) {
                return { status, code: code ?? 'validation_failed', message: 'بيانات غير صالحة', details: message };
            }
            let msg = typeof message === 'string' ? message : (MESSAGES[status] ?? 'خطأ');
            if (isDefaultEnglish(msg))
                msg = MESSAGES[status] ?? msg;
            return {
                status,
                code: code ?? CODES[status] ?? 'error',
                message: msg,
                details: details ?? (Object.keys(rest).length ? rest : undefined),
            };
        }
        const err = (e ?? {});
        if (typeof err.code === 'string' && /^P\d{4}$/.test(err.code)) {
            switch (err.code) {
                case 'P2002': return { status: 409, code: 'unique_violation', message: 'القيمة مستخدمة مسبقاً', details: err.meta?.target };
                case 'P2025': return { status: 404, code: 'not_found', message: MESSAGES[404] };
                case 'P2003': return { status: 409, code: 'relation_conflict', message: 'لا يمكن تنفيذ العملية لارتباطها بسجلات أخرى' };
                case 'P2034': return { status: 409, code: 'transaction_conflict', message: 'تعارض مؤقت، أعد المحاولة' };
            }
        }
        if (typeof err.status === 'number' && err.status >= 400 && err.status < 500 && typeof err.type === 'string') {
            const bad = err.type === 'entity.parse.failed';
            return { status: err.status, code: bad ? 'invalid_json' : 'bad_request', message: bad ? 'صيغة JSON غير صالحة' : MESSAGES[400] };
        }
        return { status: 500, code: 'internal_error', message: MESSAGES[500] };
    }
};
AllExceptionsFilter = __decorate([
    Catch()
], AllExceptionsFilter);
export { AllExceptionsFilter };
//# sourceMappingURL=all-exceptions.filter.js.map