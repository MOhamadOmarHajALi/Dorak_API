import * as openapi from "@nestjs/swagger";
import { PartialType } from '@nestjs/swagger';
import { CreatePaymentDto } from './create-payment.dto.js';
export class UpdatePaymentDto extends PartialType(CreatePaymentDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-payment.dto.js.map