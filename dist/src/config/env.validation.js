"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envSchema = void 0;
exports.validateEnv = validateEnv;
const zod_1 = require("zod");
exports.envSchema = zod_1.z.object({
    NODE_ENV: zod_1.z
        .enum(['development', 'test', 'production', 'staging'])
        .default('development'),
    PORT: zod_1.z.coerce.number().min(0).default(3000),
    DATABASE_URL: zod_1.z.string().min(1, 'DATABASE_URL is required'),
    LOG_LEVEL: zod_1.z
        .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
        .default('info'),
    SWAGGER_ENABLED: zod_1.z.coerce.boolean().default(true),
    BULL_REDIS_URL: zod_1.z
        .string()
        .url('BULL_REDIS_URL must be a valid redis url')
        .default('redis://localhost:6379'),
});
function validateEnv(config) {
    const parsed = exports.envSchema.safeParse(config);
    if (!parsed.success) {
        const issues = parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`);
        throw new Error(`Invalid environment variables:\n${issues.join('\n')}`);
    }
    return parsed.data;
}
//# sourceMappingURL=env.validation.js.map