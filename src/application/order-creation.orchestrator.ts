import { Injectable } from '@nestjs/common';
import { InventoryService } from '../modules/inventory/inventory.service';
import { OrderService } from '../modules/orders/order.service';
import { UserService } from '../modules/users/user.service';

@Injectable()
export class OrderCreationOrchestrator {
  constructor(
    private readonly userService: UserService,
    private readonly inventoryService: InventoryService,
    private readonly orderService: OrderService,
  ) {}

  async placeOrder(userId: string, productSku: string, quantity: number) {
    const user = await this.userService.getById(userId);
    const stock = await this.inventoryService.reserve(productSku, quantity);

    if (!stock.available) {
      throw new Error(`Product ${productSku} is out of stock`);
    }

    return this.orderService.create({
      userId: user.id,
      productSku,
      quantity,
    });
  }
}
