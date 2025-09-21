import { InventoryService } from '../modules/inventory/inventory.service';
import { OrderService } from '../modules/orders/order.service';
import { UserService } from '../modules/users/user.service';
export declare class OrderCreationOrchestrator {
    private readonly userService;
    private readonly inventoryService;
    private readonly orderService;
    constructor(userService: UserService, inventoryService: InventoryService, orderService: OrderService);
    placeOrder(userId: string, productSku: string, quantity: number): Promise<{
        id: string;
        userId: string;
        productSku: string;
        quantity: number;
        status: "PENDING" | "PAID" | "CANCELLED";
        createdAt: Date;
        updatedAt: Date;
    }>;
}
