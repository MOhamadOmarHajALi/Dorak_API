import * as openapi from "@nestjs/swagger";
import { PartialType } from '@nestjs/swagger';
import { CreateNotificationDto } from './create-notification.dto.js';
export class UpdateNotificationDto extends PartialType(CreateNotificationDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-notification.dto.js.map