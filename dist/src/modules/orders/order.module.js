"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const inventory_module_1 = require("../inventory/inventory.module");
const user_module_1 = require("../users/user.module");
const prisma_module_1 = require("../../infra/database/prisma.module");
const order_controller_1 = require("./order.controller");
const order_service_1 = require("./order.service");
const order_consumer_1 = require("./order.consumer");
const cancel_order_job_1 = require("./jobs/cancel-order.job");
const order_creation_orchestrator_1 = require("../../application/order-creation.orchestrator");
const events_module_1 = require("../../events/events.module");
let OrderModule = class OrderModule {
};
exports.OrderModule = OrderModule;
exports.OrderModule = OrderModule = __decorate([
    (0, common_1.Module)({
        imports: [
            prisma_module_1.PrismaModule,
            inventory_module_1.InventoryModule,
            user_module_1.UserModule,
            events_module_1.EventsModule,
            bullmq_1.BullModule.registerQueue({ name: 'orders' }),
        ],
        controllers: [order_controller_1.OrderController],
        providers: [
            order_service_1.OrderService,
            order_consumer_1.PaymentSuccessConsumer,
            cancel_order_job_1.CancelOrderJob,
            order_creation_orchestrator_1.OrderCreationOrchestrator,
        ],
        exports: [order_service_1.OrderService],
    })
], OrderModule);
//# sourceMappingURL=order.module.js.map