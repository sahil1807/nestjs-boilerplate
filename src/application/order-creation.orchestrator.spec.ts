import { describe, expect, it, vi } from 'vitest';
import type { InventoryService } from '../modules/inventory/inventory.service';
import type { OrderService } from '../modules/orders/order.service';
import type { UserService } from '../modules/users/user.service';
import { OrderCreationOrchestrator } from './order-creation.orchestrator';

describe('OrderCreationOrchestrator', () => {
  const userService = { getById: vi.fn() };
  const inventoryService = { reserve: vi.fn() };
  const orderService = { create: vi.fn() };

  const orchestrator = new OrderCreationOrchestrator(
    userService as unknown as UserService,
    inventoryService as unknown as InventoryService,
    orderService as unknown as OrderService,
  );

  it('creates an order when stock is available', async () => {
    userService.getById.mockResolvedValue({ id: 'user-1' });
    inventoryService.reserve.mockResolvedValue({ available: true });
    const order = { id: 'order-1' };
    orderService.create.mockResolvedValue(order);

    const result = await orchestrator.placeOrder('user-1', 'sku-1', 2);

    expect(result).toEqual(order);
    expect(userService.getById).toHaveBeenCalledWith('user-1');
    expect(inventoryService.reserve).toHaveBeenCalledWith('sku-1', 2);
    expect(orderService.create).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: 'user-1',
        productSku: 'sku-1',
        quantity: 2,
      }),
    );
  });

  it('throws when stock is unavailable', async () => {
    userService.getById.mockResolvedValue({ id: 'user-1' });
    inventoryService.reserve.mockResolvedValue({ available: false });

    await expect(orchestrator.placeOrder('user-1', 'sku-1', 2)).rejects.toThrow(
      'Product sku-1 is out of stock',
    );
  });
});
