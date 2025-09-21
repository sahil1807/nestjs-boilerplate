import type { PaymentSuccessEvent } from '../../events/payment.events';
import { OrderService } from './order.service';
export declare class PaymentSuccessConsumer {
    private readonly orderService;
    constructor(orderService: OrderService);
    handle(event: PaymentSuccessEvent): Promise<void>;
}
