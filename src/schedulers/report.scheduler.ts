import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class ReportScheduler {
  private readonly logger = new Logger(ReportScheduler.name);

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handle() {
    this.logger.log('Generating daily report');
    // Add domain-specific reporting logic here.
  }
}
