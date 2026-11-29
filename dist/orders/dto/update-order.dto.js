import * as openapi from "@nestjs/swagger";
import { PartialType } from '@nestjs/swagger';
import { CreateOrderDto } from './create-order.dto.js';
export class UpdateOrderDto extends PartialType(CreateOrderDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-order.dto.js.map