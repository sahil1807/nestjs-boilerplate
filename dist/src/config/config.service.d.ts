import { ConfigService as NestConfigService } from '@nestjs/config';
import { Env } from './env.validation';
export declare class AppConfigService {
    private readonly config;
    constructor(config: NestConfigService<Env, true>);
    get nodeEnv(): Env['NODE_ENV'];
    get port(): number;
    get databaseUrl(): string;
    get logLevel(): Env['LOG_LEVEL'];
    get swaggerEnabled(): boolean;
    get bullRedisUrl(): string;
}
