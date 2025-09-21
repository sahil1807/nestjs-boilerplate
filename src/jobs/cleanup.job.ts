import { Logger } from '@nestjs/common';
import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';

interface CleanupJobData {
  scope: string;
}

@Processor('maintenance')
export class CleanupJob extends WorkerHost {
  private readonly logger = new Logger(CleanupJob.name);

  async process(job: Job<CleanupJobData>) {
    if (job.name !== 'cleanup') {
      return;
    }

    this.logger.log(`Running cleanup for scope=${job.data.scope}`);
    // Implement domain-specific cleanup logic here.
  }
}
