import { PrismaService } from '../../infra/database/prisma.service';
import { CreateOrderDto, OrderDto } from './dto/order.schemas';
export declare class OrderService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(payload: CreateOrderDto): Promise<OrderDto>;
    findById(id: string): Promise<OrderDto>;
    list(): Promise<OrderDto[]>;
    markPaid(id: string): Promise<OrderDto>;
    cancel(id: string): Promise<OrderDto>;
    cancelUnpaidOlderThan(hours: number): Promise<number>;
    toResponse(order: OrderDto): {
        id: string;
        userId: string;
        productSku: string;
        quantity: number;
        status: "PENDING" | "PAID" | "CANCELLED";
        createdAt: string;
        updatedAt: string;
    };
}
