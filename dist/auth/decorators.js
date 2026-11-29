import { createParamDecorator, SetMetadata } from '@nestjs/common';
export const ROLES_KEY = 'roles';
export const Roles = (...roles) => SetMetadata(ROLES_KEY, roles);
export const CurrentUser = createParamDecorator((_, ctx) => ctx.switchToHttp().getRequest().user);
//# sourceMappingURL=decorators.js.map