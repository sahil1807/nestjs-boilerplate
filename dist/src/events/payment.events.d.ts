import { EventEmitter2 } from '@nestjs/event-emitter';
export declare const PAYMENT_SUCCESS_EVENT = "payment.success";
export interface PaymentSuccessEvent {
    orderId: string;
    transactionId: string;
}
export declare class PaymentEvents {
    private readonly emitter;
    constructor(emitter: EventEmitter2);
    emitPaymentSuccess(payload: PaymentSuccessEvent): void;
}
