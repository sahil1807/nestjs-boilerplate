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
exports.OrderCreationOrchestrator = void 0;
const common_1 = require("@nestjs/common");
const inventory_service_1 = require("../modules/inventory/inventory.service");
const order_service_1 = require("../modules/orders/order.service");
const user_service_1 = require("../modules/users/user.service");
let OrderCreationOrchestrator = class OrderCreationOrchestrator {
    userService;
    inventoryService;
    orderService;
    constructor(userService, inventoryService, orderService) {
        this.userService = userService;
        this.inventoryService = inventoryService;
        this.orderService = orderService;
    }
    async placeOrder(userId, productSku, quantity) {
        const user = await this.userService.getById(userId);
        const stock = await this.inventoryService.reserve(productSku, quantity);
        if (!stock.available) {
            throw new Error(`Product ${productSku} is out of stock`);
        }
        return this.orderService.create({
            userId: user.id,
            productSku,
            quantity,
        });
    }
};
exports.OrderCreationOrchestrator = OrderCreationOrchestrator;
exports.OrderCreationOrchestrator = OrderCreationOrchestrator = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_service_1.UserService,
        inventory_service_1.InventoryService,
        order_service_1.OrderService])
], OrderCreationOrchestrator);
//# sourceMappingURL=order-creation.orchestrator.js.map