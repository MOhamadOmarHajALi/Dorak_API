import { BadRequestException, Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { access, mkdir, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { PrismaService } from '../prisma/prisma.service.js';
import { UPLOAD_REF, UPLOADS_DIR, UPLOADS_URL_PREFIX } from './uploads.constants.js';
import { UploadedImage } from './uploaded-image.js';

type Kind = 'jpg' | 'png' | 'webp';
const MIME: Record<Kind, string> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const DAY = 86_400_000;

type UploadedFile = { buffer: Buffer; size: number };

/** يتعرّف على النوع من محتوى الملف نفسه، لا من اسمه ولا من النوع الذي يعلنه العميل */
function sniff(buf: Buffer): Kind | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.length >= 8 && buf.subarray(0, 8).equals(PNG_SIGNATURE)) return 'png';
  if (buf.length >= 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}

const toPath = (url: string) => join(UPLOADS_DIR, url.slice(UPLOADS_URL_PREFIX.length + 1));

@Injectable()
export class UploadsService implements OnModuleInit, OnModuleDestroy {
  private timer?: NodeJS.Timeout;

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    await mkdir(UPLOADS_DIR, { recursive: true });
    const run = () => this.cleanupOrphans().catch(() => undefined);
    void run();
    this.timer = setInterval(run, DAY);
    this.timer.unref();
  }

  onModuleDestroy() {
    if (this.timer) clearInterval(this.timer);
  }

  /** يفحص كل الملفات أولاً ثم يكتبها. أي فشل في الكتابة يمسح ما كُتب */
  async saveImages(files: UploadedImage[] | undefined) {
    if (!files?.length) {
      throw new BadRequestException({ code: 'no_files', message: 'لم يُرسَل أي ملف (اسم الحقل: files)' });
    }

    const checked = files.map((f, i) => {
      const kind = sniff(f.buffer);
      if (!kind) {
        throw new BadRequestException({
          code: 'invalid_image', message: `الملف رقم ${i + 1} ليس صورة JPG أو PNG أو WEBP صالحة`,
        });
      }
      return { f, kind };
    });

    const saved: { url: string; filename: string; size: number; mimetype: string }[] = [];
    try {
      for (const { f, kind } of checked) {
        const filename = `${randomUUID()}.${kind}`;
        await writeFile(join(UPLOADS_DIR, filename), f.buffer, { flag: 'wx' });
        saved.push({ url: `${UPLOADS_URL_PREFIX}/${filename}`, filename, size: f.size, mimetype: MIME[kind] });
      }
    } catch (e) {
      await this.remove(saved.map((s) => s.url));
      throw e;
    }
    return saved;
  }

  /** يتأكد أن كل مسار موجود فعلاً على القرص (يستعمله حفظ المنتج) */
  async assertExist(urls: (string | null | undefined)[]) {
    const missing: string[] = [];
    for (const u of urls) {
      if (!u) continue;
      if (!UPLOAD_REF.test(u)) { missing.push(u); continue; }
      try { await access(toPath(u)); } catch { missing.push(u); }
    }
    if (missing.length) {
      throw new BadRequestException({
        code: 'image_not_found', message: 'صورة غير موجودة، أعد رفعها', details: { missing },
      });
    }
  }

  /** يحذف الملفات، ويتجاهل أي مسار لا يطابق نمط ما رفعناه (حماية من حذف ملفات أخرى) */
  async remove(urls: (string | null | undefined)[]) {
    await Promise.all(
      urls.filter((u): u is string => !!u && UPLOAD_REF.test(u)).map((u) => unlink(toPath(u)).catch(() => undefined)),
    );
  }

  /** يمسح الصور التي لا يشير إليها أي منتج أو لعبة، بعد مهلة (صورة رُفعت ولم يُحفظ منتجها بعد) */
  async cleanupOrphans(graceMs = DAY) {
    const [products, games] = await Promise.all([
      this.prisma.product.findMany({ select: { images: true } }),
      this.prisma.packageGame.findMany({ where: { imageUrl: { not: null } }, select: { imageUrl: true } }),
    ]);
    const used = new Set<string>();
    for (const p of products) if (Array.isArray(p.images)) for (const u of p.images) if (typeof u === 'string') used.add(u);
    for (const g of games) if (g.imageUrl) used.add(g.imageUrl);

    let removed = 0;
    for (const name of await readdir(UPLOADS_DIR)) {
      const url = `${UPLOADS_URL_PREFIX}/${name}`;
      if (!UPLOAD_REF.test(url) || used.has(url)) continue;
      const s = await stat(join(UPLOADS_DIR, name));
      if (Date.now() - s.mtimeMs < graceMs) continue;
      await unlink(join(UPLOADS_DIR, name)).catch(() => undefined);
      removed++;
    }
    return removed;
  }
}