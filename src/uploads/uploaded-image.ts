/** الحقول التي نستعملها فقط من ملف Multer (يُحفظ في الذاكرة) */
export interface UploadedImage {
  buffer: Buffer;
  size: number;
  originalname: string;
  mimetype: string;
}