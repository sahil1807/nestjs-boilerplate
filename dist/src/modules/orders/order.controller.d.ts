import { Queue } from 'bullmq';
import type { CreateOrderDto, UpdateOrderStatusDto } from './dto/order.schemas';
import { OrderCreationOrchestrator } from '../../application/order-creation.orchestrator';
import { OrderService } from './order.service';
import { PaymentEvents } from '../../events/payment.events';
export declare class OrderController {
    private readonly orchestrator;
    private readonly orderService;
    private readonly paymentEvents;
    private readonly ordersQueue;
    constructor(orchestrator: OrderCreationOrchestrator, orderService: OrderService, paymentEvents: PaymentEvents, ordersQueue: Queue);
    create(body: CreateOrderDto): Promise<{
        id: string;
        userId: string;
        productSku: string;
        quantity: number;
        status: "PENDING" | "PAID" | "CANCELLED";
        createdAt: string;
        updatedAt: string;
    }>;
    list(): Promise<{
        id: string;
        userId: string;
        productSku: string;
        quantity: number;
        status: "PENDING" | "PAID" | "CANCELLED";
        createdAt: string;
        updatedAt: string;
    }[]>;
    get(id: string): Promise<{
        id: string;
        userId: string;
        productSku: string;
        quantity: number;
        status: "PENDING" | "PAID" | "CANCELLED";
        createdAt: string;
        updatedAt: string;
    }>;
    markPaid(id: string): Promise<{
        id: string;
        userId: string;
        productSku: string;
        quantity: number;
        status: "PENDING" | "PAID" | "CANCELLED";
        createdAt: string;
        updatedAt: string;
    }>;
    confirmPayment(id: string): Promise<{
        status: string;
        orderId: string;
    }>;
    updateStatus(id: string, body: UpdateOrderStatusDto): Promise<{
        id: string;
        userId: string;
        productSku: string;
        quantity: number;
        status: "PENDING" | "PAID" | "CANCELLED";
        createdAt: string;
        updatedAt: string;
    }>;
}
