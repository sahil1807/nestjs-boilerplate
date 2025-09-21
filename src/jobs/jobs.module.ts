import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { CleanupJob } from './cleanup.job';

@Module({
  imports: [BullModule.registerQueue({ name: 'maintenance' })],
  providers: [CleanupJob],
})
export class JobsModule {}
