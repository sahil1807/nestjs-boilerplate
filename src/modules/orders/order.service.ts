import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import {
  CreateOrderDto,
  OrderDto,
  ORDER_STATUS,
  orderResponseSchema,
  orderSchema,
} from './dto/order.schemas';

@Injectable()
export class OrderService {
  constructor(private readonly prisma: PrismaService) {}

  async create(payload: CreateOrderDto): Promise<OrderDto> {
    const order = await this.prisma.order.create({
      data: {
        userId: payload.userId,
        productSku: payload.productSku,
        quantity: payload.quantity,
      },
    });

    return orderSchema.parse(order);
  }

  async findById(id: string): Promise<OrderDto> {
    const order = await this.prisma.order.findUnique({ where: { id } });

    if (!order) {
      throw new NotFoundException(`Order ${id} not found`);
    }

    return orderSchema.parse(order);
  }

  async list(): Promise<OrderDto[]> {
    const orders = await this.prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return orders.map((order) => orderSchema.parse(order));
  }

  async markPaid(id: string): Promise<OrderDto> {
    await this.findById(id);
    const order = await this.prisma.order.update({
      where: { id },
      data: { status: ORDER_STATUS.PAID },
    });
    return orderSchema.parse(order);
  }

  async cancel(id: string): Promise<OrderDto> {
    await this.findById(id);
    const order = await this.prisma.order.update({
      where: { id },
      data: { status: ORDER_STATUS.CANCELLED },
    });
    return orderSchema.parse(order);
  }

  async cancelUnpaidOlderThan(hours: number): Promise<number> {
    const threshold = new Date(Date.now() - hours * 60 * 60 * 1000);

    const result = await this.prisma.order.updateMany({
      where: {
        status: ORDER_STATUS.PENDING,
        createdAt: { lt: threshold },
      },
      data: { status: ORDER_STATUS.CANCELLED },
    });

    return result.count;
  }

  toResponse(order: OrderDto) {
    return orderResponseSchema.parse({
      ...order,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
    });
  }
}
