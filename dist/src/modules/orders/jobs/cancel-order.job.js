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
exports.CancelOrderJob = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const order_service_1 = require("../order.service");
let CancelOrderJob = class CancelOrderJob extends bullmq_1.WorkerHost {
    orderService;
    constructor(orderService) {
        super();
        this.orderService = orderService;
    }
    async process(job) {
        if (job.name !== 'cancel') {
            return;
        }
        const { orderId } = job.data;
        await this.orderService.cancel(orderId);
    }
};
exports.CancelOrderJob = CancelOrderJob;
exports.CancelOrderJob = CancelOrderJob = __decorate([
    (0, bullmq_1.Processor)('orders'),
    __metadata("design:paramtypes", [order_service_1.OrderService])
], CancelOrderJob);
//# sourceMappingURL=cancel-order.job.js.map