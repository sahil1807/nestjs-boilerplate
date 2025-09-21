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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderController = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const crypto_1 = require("crypto");
const zod_validation_pipe_1 = require("../../common/pipes/zod-validation.pipe");
const order_schemas_1 = require("./dto/order.schemas");
const order_creation_orchestrator_1 = require("../../application/order-creation.orchestrator");
const order_service_1 = require("./order.service");
const payment_events_1 = require("../../events/payment.events");
function toResponse(order) {
    return order;
}
let OrderController = class OrderController {
    orchestrator;
    orderService;
    paymentEvents;
    ordersQueue;
    constructor(orchestrator, orderService, paymentEvents, ordersQueue) {
        this.orchestrator = orchestrator;
        this.orderService = orderService;
        this.paymentEvents = paymentEvents;
        this.ordersQueue = ordersQueue;
    }
    async create(body) {
        const order = await this.orchestrator.placeOrder(body.userId, body.productSku, body.quantity);
        await this.ordersQueue.add('cancel', { orderId: order.id }, { delay: 1000 * 60 * 15 });
        return toResponse(this.orderService.toResponse(order));
    }
    async list() {
        const orders = await this.orderService.list();
        return orders.map((order) => this.orderService.toResponse(order));
    }
    async get(id) {
        const order = await this.orderService.findById(id);
        return this.orderService.toResponse(order);
    }
    async markPaid(id) {
        const order = await this.orderService.markPaid(id);
        return this.orderService.toResponse(order);
    }
    async confirmPayment(id) {
        this.paymentEvents.emitPaymentSuccess({
            orderId: id,
            transactionId: (0, crypto_1.randomUUID)(),
        });
        return { status: 'accepted', orderId: id };
    }
    async updateStatus(id, body) {
        if (body.status === 'PAID') {
            return this.orderService.toResponse(await this.orderService.markPaid(id));
        }
        if (body.status === 'CANCELLED') {
            return this.orderService.toResponse(await this.orderService.cancel(id));
        }
        return this.orderService.toResponse(await this.orderService.findById(id));
    }
};
exports.OrderController = OrderController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)(new zod_validation_pipe_1.ZodValidationPipe(order_schemas_1.createOrderSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':id/pay'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "markPaid", null);
__decorate([
    (0, common_1.Post)(':id/payment-confirmation'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "confirmPayment", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)(new zod_validation_pipe_1.ZodValidationPipe(order_schemas_1.updateOrderStatusSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "updateStatus", null);
exports.OrderController = OrderController = __decorate([
    (0, common_1.Controller)('orders'),
    __param(3, (0, bullmq_1.InjectQueue)('orders')),
    __metadata("design:paramtypes", [order_creation_orchestrator_1.OrderCreationOrchestrator,
        order_service_1.OrderService,
        payment_events_1.PaymentEvents,
        bullmq_2.Queue])
], OrderController);
//# sourceMappingURL=order.controller.js.map