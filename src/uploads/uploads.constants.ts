import { join } from 'node:path';

export const UPLOADS_DIR = join(process.cwd(), 'uploads');
export const UPLOADS_URL_PREFIX = '/uploads';
export const MAX_FILE_SIZE = 5 * 1024 * 1024;   // 5MB للصورة
export const MAX_FILES = 10;                    // في الطلب الواحد

/** شكل المسار الذي ننتجه نحن فقط، ونستعمله للتحقق قبل أي حذف أو حفظ */
export const UPLOAD_REF = /^\/uploads\/[0-9a-f-]{36}\.(jpg|png|webp)$/;