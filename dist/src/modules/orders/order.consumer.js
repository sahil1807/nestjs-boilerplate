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
exports.PaymentSuccessConsumer = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const payment_events_1 = require("../../events/payment.events");
const order_service_1 = require("./order.service");
let PaymentSuccessConsumer = class PaymentSuccessConsumer {
    orderService;
    constructor(orderService) {
        this.orderService = orderService;
    }
    async handle(event) {
        await this.orderService.markPaid(event.orderId);
    }
};
exports.PaymentSuccessConsumer = PaymentSuccessConsumer;
__decorate([
    (0, event_emitter_1.OnEvent)(payment_events_1.PAYMENT_SUCCESS_EVENT),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentSuccessConsumer.prototype, "handle", null);
exports.PaymentSuccessConsumer = PaymentSuccessConsumer = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [order_service_1.OrderService])
], PaymentSuccessConsumer);
//# sourceMappingURL=order.consumer.js.map