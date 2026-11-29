import { UploadsService } from './uploads.service.js';
import type { UploadedImage } from './uploaded-image.js';
export declare class UploadsController {
    private readonly uploads;
    constructor(uploads: UploadsService);
    upload(files: UploadedImage[]): Promise<{
        url: string;
        filename: string;
        size: number;
        mimetype: string;
    }[]>;
}
