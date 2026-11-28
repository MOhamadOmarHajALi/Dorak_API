import { Controller, Post, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Throttle } from '@nestjs/throttler';
import { Roles } from '../auth/decorators.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { MAX_FILE_SIZE, MAX_FILES } from './uploads.constants.js';
import { UploadsService } from './uploads.service.js';
import type { UploadedImage } from './uploaded-image.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('admin/uploads')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class UploadsController {
  constructor(private readonly uploads: UploadsService) {}

  /** multipart/form-data: الحقل files (عدة ملفات). بلا storage يحتفظ Multer بالملف في الذاكرة (buffer) */
  @Post('images')
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @UseInterceptors(FilesInterceptor('files', MAX_FILES, { limits: { fileSize: MAX_FILE_SIZE, files: MAX_FILES } }))
upload(@UploadedFiles() files: UploadedImage[]) {
  return this.uploads.saveImages(files);
}
}