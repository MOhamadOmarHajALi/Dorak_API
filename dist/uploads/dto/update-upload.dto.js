import * as openapi from "@nestjs/swagger";
import { PartialType } from '@nestjs/swagger';
import { CreateUploadDto } from './create-upload.dto.js';
export class UpdateUploadDto extends PartialType(CreateUploadDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-upload.dto.js.map