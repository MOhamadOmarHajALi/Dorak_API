import { join } from 'node:path';
export const UPLOADS_DIR = join(process.cwd(), 'uploads');
export const UPLOADS_URL_PREFIX = '/uploads';
export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const MAX_FILES = 10;
export const UPLOAD_REF = /^\/uploads\/[0-9a-f-]{36}\.(jpg|png|webp)$/;
//# sourceMappingURL=uploads.constants.js.map