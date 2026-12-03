import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import type { Request, Response } from 'express';

const CODES: Record<number, string> = {
  400: 'bad_request', 401: 'unauthorized', 403: 'forbidden', 404: 'not_found',
  409: 'conflict', 413: 'payload_too_large', 422: 'unprocessable', 429: 'too_many_requests',
};
const MESSAGES: Record<number, string> = {
  400: 'طلب غير صالح', 401: 'يلزم تسجيل الدخول', 403: 'غير مصرّح', 404: 'العنصر غير موجود',
  409: 'تعارض مع الحالة الحالية', 413: 'حجم الطلب كبير جداً', 422: 'بيانات غير قابلة للمعالجة',
  429: 'محاولات كثيرة، حاول لاحقاً', 500: 'حدث خطأ غير متوقع',
};
const isDefaultEnglish = (m: string) =>
  /^(Bad Request|Unauthorized|Forbidden|Not Found|Conflict|Too Many Requests|Internal Server Error|Payload Too Large|Unprocessable Entity)$/.test(m) ||
  m.startsWith('Cannot ') || m.startsWith('ThrottlerException');

interface Normalized { status: number; code: string; message: string; details?: unknown }

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly log = new Logger('Exceptions');

  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const res = http.getResponse<Response>();
    const req = http.getRequest<Request>();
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

  private normalize(e: unknown): Normalized {
    if (e instanceof HttpException) {
      const status = e.getStatus();
      const r = e.getResponse();
      const o: Record<string, any> = typeof r === 'string' ? { message: r } : (r as Record<string, any>);
      const { code, message, details, statusCode, error, ...rest } = o;

      if (Array.isArray(message)) {
        return { status, code: code ?? 'validation_failed', message: 'بيانات غير صالحة', details: message };
      }
      let msg = typeof message === 'string' ? message : (MESSAGES[status] ?? 'خطأ');
      if (isDefaultEnglish(msg)) msg = MESSAGES[status] ?? msg;

      return {
        status,
        code: code ?? CODES[status] ?? 'error',
        message: msg,
        details: details ?? (Object.keys(rest).length ? rest : undefined),  // مثل unavailableProductIds
      };
    }

    const err = (e ?? {}) as { code?: unknown; meta?: any; status?: unknown; type?: unknown };

    // أخطاء Prisma (بدون استيراد أصناف الأخطاء)
    if (typeof err.code === 'string' && /^P\d{4}$/.test(err.code)) {
      switch (err.code) {
        case 'P2002': return { status: 409, code: 'unique_violation', message: 'القيمة مستخدمة مسبقاً', details: err.meta?.target };
        case 'P2025': return { status: 404, code: 'not_found', message: MESSAGES[404] };
        case 'P2003': return { status: 409, code: 'relation_conflict', message: 'لا يمكن تنفيذ العملية لارتباطها بسجلات أخرى' };
        case 'P2034': return { status: 409, code: 'transaction_conflict', message: 'تعارض مؤقت، أعد المحاولة' };
      }
    }

    // أخطاء body-parser (JSON مكسور...)
    if (typeof err.status === 'number' && err.status >= 400 && err.status < 500 && typeof err.type === 'string') {
      const bad = err.type === 'entity.parse.failed';
      return { status: err.status, code: bad ? 'invalid_json' : 'bad_request', message: bad ? 'صيغة JSON غير صالحة' : MESSAGES[400] };
    }

    return { status: 500, code: 'internal_error', message: MESSAGES[500] };
  }
}