import { HealthCheckService } from '@nestjs/terminus';
import { DatabaseHealthIndicator } from './database.health';
export declare class HealthController {
    private readonly health;
    private readonly databaseIndicator;
    constructor(health: HealthCheckService, databaseIndicator: DatabaseHealthIndicator);
    check(): Promise<import("@nestjs/terminus").HealthCheckResult>;
}
