import * as openapi from "@nestjs/swagger";
import { PartialType } from '@nestjs/swagger';
import { CreateProductDto } from './products.dto.js';
export class UpdateProductDto extends PartialType(CreateProductDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
//# sourceMappingURL=update-product.dto.js.map