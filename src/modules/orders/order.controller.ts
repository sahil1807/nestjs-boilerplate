import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { randomUUID } from 'crypto';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type {
  CreateOrderDto,
  OrderResponseDto,
  UpdateOrderStatusDto,
} from './dto/order.schemas';
import {
  createOrderSchema,
  updateOrderStatusSchema,
} from './dto/order.schemas';
import { OrderCreationOrchestrator } from '../../application/order-creation.orchestrator';
import { OrderService } from './order.service';
import { PaymentEvents } from '../../events/payment.events';

function toResponse(order: OrderResponseDto) {
  return order;
}

@Controller('orders')
export class OrderController {
  constructor(
    private readonly orchestrator: OrderCreationOrchestrator,
    private readonly orderService: OrderService,
    private readonly paymentEvents: PaymentEvents,
    @InjectQueue('orders') private readonly ordersQueue: Queue,
  ) {}

  @Post()
  async create(
    @Body(new ZodValidationPipe(createOrderSchema)) body: CreateOrderDto,
  ) {
    const order = await this.orchestrator.placeOrder(
      body.userId,
      body.productSku,
      body.quantity,
    );
    await this.ordersQueue.add(
      'cancel',
      { orderId: order.id },
      { delay: 1000 * 60 * 15 },
    );

    return toResponse(this.orderService.toResponse(order));
  }

  @Get()
  async list() {
    const orders = await this.orderService.list();
    return orders.map((order) => this.orderService.toResponse(order));
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const order = await this.orderService.findById(id);
    return this.orderService.toResponse(order);
  }

  @Patch(':id/pay')
  async markPaid(@Param('id') id: string) {
    const order = await this.orderService.markPaid(id);
    return this.orderService.toResponse(order);
  }

  @Post(':id/payment-confirmation')
  async confirmPayment(@Param('id') id: string) {
    this.paymentEvents.emitPaymentSuccess({
      orderId: id,
      transactionId: randomUUID(),
    });

    return { status: 'accepted', orderId: id };
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateOrderStatusSchema))
    body: UpdateOrderStatusDto,
  ) {
    if (body.status === 'PAID') {
      return this.orderService.toResponse(await this.orderService.markPaid(id));
    }

    if (body.status === 'CANCELLED') {
      return this.orderService.toResponse(await this.orderService.cancel(id));
    }

    return this.orderService.toResponse(await this.orderService.findById(id));
  }
}
