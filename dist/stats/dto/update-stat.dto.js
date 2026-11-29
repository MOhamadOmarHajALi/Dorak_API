import * as openapi from "@nestjs/swagger";
import { PartialType } from '@nestjs/swagger';
import { CreateStatDto } from './create-stat.dto.js';
export class UpdateStatDto extends PartialType(CreateStatDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-stat.dto.js.map