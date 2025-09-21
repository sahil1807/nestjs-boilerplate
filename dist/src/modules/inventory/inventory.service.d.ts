export declare class InventoryService {
    private readonly logger;
    reserve(productSku: string, quantity: number): Promise<{
        available: boolean;
    }>;
}
