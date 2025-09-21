import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { PAYMENT_SUCCESS_EVENT } from '../../events/payment.events';
import type { PaymentSuccessEvent } from '../../events/payment.events';
import { OrderService } from './order.service';

@Injectable()
export class PaymentSuccessConsumer {
  constructor(private readonly orderService: OrderService) {}

  @OnEvent(PAYMENT_SUCCESS_EVENT)
  async handle(event: PaymentSuccessEvent) {
    await this.orderService.markPaid(event.orderId);
  }
}
