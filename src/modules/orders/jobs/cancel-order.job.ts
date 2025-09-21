import { Processor, WorkerHost } from '@nestjs/bullmq';
import type { Job } from 'bullmq';
import { OrderService } from '../order.service';

interface CancelOrderJobData {
  orderId: string;
}

@Processor('orders')
export class CancelOrderJob extends WorkerHost {
  constructor(private readonly orderService: OrderService) {
    super();
  }

  async process(job: Job<CancelOrderJobData>) {
    if (job.name !== 'cancel') {
      return;
    }

    const { orderId } = job.data;
    await this.orderService.cancel(orderId);
  }
}
