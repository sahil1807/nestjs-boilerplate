import { WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
interface CleanupJobData {
    scope: string;
}
export declare class CleanupJob extends WorkerHost {
    private readonly logger;
    process(job: Job<CleanupJobData>): Promise<void>;
}
export {};
