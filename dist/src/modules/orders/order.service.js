"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/database/prisma.service");
const order_schemas_1 = require("./dto/order.schemas");
let OrderService = class OrderService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(payload) {
        const order = await this.prisma.order.create({
            data: {
                userId: payload.userId,
                productSku: payload.productSku,
                quantity: payload.quantity,
            },
        });
        return order_schemas_1.orderSchema.parse(order);
    }
    async findById(id) {
        const order = await this.prisma.order.findUnique({ where: { id } });
        if (!order) {
            throw new common_1.NotFoundException(`Order ${id} not found`);
        }
        return order_schemas_1.orderSchema.parse(order);
    }
    async list() {
        const orders = await this.prisma.order.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return orders.map((order) => order_schemas_1.orderSchema.parse(order));
    }
    async markPaid(id) {
        await this.findById(id);
        const order = await this.prisma.order.update({
            where: { id },
            data: { status: order_schemas_1.ORDER_STATUS.PAID },
        });
        return order_schemas_1.orderSchema.parse(order);
    }
    async cancel(id) {
        await this.findById(id);
        const order = await this.prisma.order.update({
            where: { id },
            data: { status: order_schemas_1.ORDER_STATUS.CANCELLED },
        });
        return order_schemas_1.orderSchema.parse(order);
    }
    async cancelUnpaidOlderThan(hours) {
        const threshold = new Date(Date.now() - hours * 60 * 60 * 1000);
        const result = await this.prisma.order.updateMany({
            where: {
                status: order_schemas_1.ORDER_STATUS.PENDING,
                createdAt: { lt: threshold },
            },
            data: { status: order_schemas_1.ORDER_STATUS.CANCELLED },
        });
        return result.count;
    }
    toResponse(order) {
        return order_schemas_1.orderResponseSchema.parse({
            ...order,
            createdAt: order.createdAt.toISOString(),
            updatedAt: order.updatedAt.toISOString(),
        });
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrderService);
//# sourceMappingURL=order.service.js.map