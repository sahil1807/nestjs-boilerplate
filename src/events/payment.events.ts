import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

export const PAYMENT_SUCCESS_EVENT = 'payment.success';

export interface PaymentSuccessEvent {
  orderId: string;
  transactionId: string;
}

@Injectable()
export class PaymentEvents {
  constructor(private readonly emitter: EventEmitter2) {}

  emitPaymentSuccess(payload: PaymentSuccessEvent) {
    this.emitter.emit(PAYMENT_SUCCESS_EVENT, payload);
  }
}
