export function validateEnv(env) {
    const missing = ['DATABASE_URL', 'JWT_ACCESS_SECRET'].filter((k) => !env[k]);
    if (missing.length)
        throw new Error(`متغيرات بيئة ناقصة: ${missing.join(', ')}`);
    if (String(env.JWT_ACCESS_SECRET).length < 32) {
        throw new Error('JWT_ACCESS_SECRET يجب ألا يقل عن 32 حرفاً');
    }
    return env;
}
//# sourceMappingURL=env.validation.js.map