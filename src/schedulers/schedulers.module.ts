import { Module } from '@nestjs/common';
import { ReportScheduler } from './report.scheduler';

@Module({
  providers: [ReportScheduler],
})
export class SchedulersModule {}
