"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const bullmq_1 = require("@nestjs/bullmq");
const event_emitter_1 = require("@nestjs/event-emitter");
const nestjs_pino_1 = require("nestjs-pino");
const schedule_1 = require("@nestjs/schedule");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
const config_service_1 = require("./config/config.service");
const config_module_1 = require("./config/config.module");
const events_module_1 = require("./events/events.module");
const inventory_module_1 = require("./modules/inventory/inventory.module");
const order_module_1 = require("./modules/orders/order.module");
const user_module_1 = require("./modules/users/user.module");
const jobs_module_1 = require("./jobs/jobs.module");
const schedulers_module_1 = require("./schedulers/schedulers.module");
const prisma_module_1 = require("./infra/database/prisma.module");
const health_module_1 = require("./modules/health/health.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_module_1.ConfigModule,
            nestjs_pino_1.LoggerModule.forRootAsync({
                inject: [config_service_1.AppConfigService],
                useFactory: (config) => ({
                    pinoHttp: {
                        level: config.logLevel,
                        transport: config.nodeEnv === 'development'
                            ? {
                                target: 'pino-pretty',
                                options: { colorize: true, singleLine: true },
                            }
                            : undefined,
                    },
                }),
            }),
            event_emitter_1.EventEmitterModule.forRoot({
                delimiter: '.',
                wildcard: false,
            }),
            bullmq_1.BullModule.forRootAsync({
                inject: [config_service_1.AppConfigService],
                useFactory: (config) => ({
                    connection: {
                        url: config.bullRedisUrl,
                    },
                }),
            }),
            schedule_1.ScheduleModule.forRoot(),
            prisma_module_1.PrismaModule,
            user_module_1.UserModule,
            inventory_module_1.InventoryModule,
            order_module_1.OrderModule,
            jobs_module_1.JobsModule,
            schedulers_module_1.SchedulersModule,
            events_module_1.EventsModule,
            health_module_1.HealthModule,
        ],
        providers: [
            {
                provide: core_1.APP_FILTER,
                useClass: http_exception_filter_1.HttpExceptionFilter,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map