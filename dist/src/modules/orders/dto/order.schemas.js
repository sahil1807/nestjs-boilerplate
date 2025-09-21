"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrderStatusSchema = exports.createOrderSchema = exports.orderResponseSchema = exports.orderSchema = exports.orderStatusSchema = exports.orderStatusValues = exports.ORDER_STATUS = void 0;
const zod_1 = require("zod");
exports.ORDER_STATUS = {
    PENDING: 'PENDING',
    PAID: 'PAID',
    CANCELLED: 'CANCELLED',
};
exports.orderStatusValues = Object.values(exports.ORDER_STATUS);
exports.orderStatusSchema = zod_1.z.nativeEnum(exports.ORDER_STATUS);
exports.orderSchema = zod_1.z.object({
    id: zod_1.z.string().cuid(),
    userId: zod_1.z.string().cuid(),
    productSku: zod_1.z.string(),
    quantity: zod_1.z.number().int().positive(),
    status: exports.orderStatusSchema,
    createdAt: zod_1.z.date(),
    updatedAt: zod_1.z.date(),
});
exports.orderResponseSchema = exports.orderSchema.extend({
    createdAt: zod_1.z.string().datetime(),
    updatedAt: zod_1.z.string().datetime(),
});
exports.createOrderSchema = zod_1.z.object({
    userId: zod_1.z.string().cuid(),
    productSku: zod_1.z.string().min(1),
    quantity: zod_1.z.coerce.number().int().positive(),
});
exports.updateOrderStatusSchema = zod_1.z.object({
    status: exports.orderStatusSchema,
});
//# sourceMappingURL=order.schemas.js.map