import { z } from 'zod';
export declare const ORDER_STATUS: {
    readonly PENDING: "PENDING";
    readonly PAID: "PAID";
    readonly CANCELLED: "CANCELLED";
};
export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
export declare const orderStatusValues: OrderStatus[];
export declare const orderStatusSchema: z.ZodEnum<{
    readonly PENDING: "PENDING";
    readonly PAID: "PAID";
    readonly CANCELLED: "CANCELLED";
}>;
export declare const orderSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
    productSku: z.ZodString;
    quantity: z.ZodNumber;
    status: z.ZodEnum<{
        readonly PENDING: "PENDING";
        readonly PAID: "PAID";
        readonly CANCELLED: "CANCELLED";
    }>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, z.core.$strip>;
export declare const orderResponseSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
    productSku: z.ZodString;
    quantity: z.ZodNumber;
    status: z.ZodEnum<{
        readonly PENDING: "PENDING";
        readonly PAID: "PAID";
        readonly CANCELLED: "CANCELLED";
    }>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strip>;
export declare const createOrderSchema: z.ZodObject<{
    userId: z.ZodString;
    productSku: z.ZodString;
    quantity: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>;
export declare const updateOrderStatusSchema: z.ZodObject<{
    status: z.ZodEnum<{
        readonly PENDING: "PENDING";
        readonly PAID: "PAID";
        readonly CANCELLED: "CANCELLED";
    }>;
}, z.core.$strip>;
export type OrderDto = z.infer<typeof orderSchema>;
export type OrderResponseDto = z.infer<typeof orderResponseSchema>;
export type CreateOrderDto = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusDto = z.infer<typeof updateOrderStatusSchema>;
