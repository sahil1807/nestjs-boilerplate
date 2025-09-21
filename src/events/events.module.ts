import { Module } from '@nestjs/common';
import { PaymentEvents } from './payment.events';

@Module({
  providers: [PaymentEvents],
  exports: [PaymentEvents],
})
export class EventsModule {}
