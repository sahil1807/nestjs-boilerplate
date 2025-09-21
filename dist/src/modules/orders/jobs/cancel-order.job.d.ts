import { WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { OrderService } from '../order.service';
interface CancelOrderJobData {
    orderId: string;
}
export declare class CancelOrderJob extends WorkerHost {
    private readonly orderService;
    constructor(orderService: OrderService);
    process(job: Job<CancelOrderJobData>): Promise<void>;
}
export {};
