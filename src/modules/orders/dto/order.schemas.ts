import { z } from 'zod';

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  PAID: 'PAID',
  CANCELLED: 'CANCELLED',
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

export const orderStatusValues = Object.values(ORDER_STATUS) as OrderStatus[];

export const orderStatusSchema = z.nativeEnum(ORDER_STATUS);

export const orderSchema = z.object({
  id: z.string().cuid(),
  userId: z.string().cuid(),
  productSku: z.string(),
  quantity: z.number().int().positive(),
  status: orderStatusSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const orderResponseSchema = orderSchema.extend({
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const createOrderSchema = z.object({
  userId: z.string().cuid(),
  productSku: z.string().min(1),
  quantity: z.coerce.number().int().positive(),
});

export const updateOrderStatusSchema = z.object({
  status: orderStatusSchema,
});

export type OrderDto = z.infer<typeof orderSchema>;
export type OrderResponseDto = z.infer<typeof orderResponseSchema>;
export type CreateOrderDto = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusDto = z.infer<typeof updateOrderStatusSchema>;
