import { BadRequestException, ValidationPipe } from '@nestjs/common';
function flatten(errors, parent = '') {
    return errors.flatMap((e) => {
        const field = parent ? `${parent}.${e.property}` : e.property;
        const own = e.constraints ? [{ field, messages: Object.values(e.constraints) }] : [];
        return [...own, ...(e.children?.length ? flatten(e.children, field) : [])];
    });
}
export const appValidationPipe = () => new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors) => new BadRequestException({
        code: 'validation_failed',
        message: 'بيانات غير صالحة',
        details: flatten(errors),
    }),
});
//# sourceMappingURL=app-validation.pipe.js.map