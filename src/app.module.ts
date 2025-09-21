import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { BullModule } from '@nestjs/bullmq';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { LoggerModule } from 'nestjs-pino';
import { ScheduleModule } from '@nestjs/schedule';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { AppConfigService } from './config/config.service';
import { ConfigModule } from './config/config.module';
import { EventsModule } from './events/events.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { OrderModule } from './modules/orders/order.module';
import { UserModule } from './modules/users/user.module';
import { JobsModule } from './jobs/jobs.module';
import { SchedulersModule } from './schedulers/schedulers.module';
import { PrismaModule } from './infra/database/prisma.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule,
    LoggerModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        pinoHttp: {
          level: config.logLevel,
          transport:
            config.nodeEnv === 'development'
              ? {
                  target: 'pino-pretty',
                  options: { colorize: true, singleLine: true },
                }
              : undefined,
        },
      }),
    }),
    EventEmitterModule.forRoot({
      delimiter: '.',
      wildcard: false,
    }),
    BullModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        connection: {
          url: config.bullRedisUrl,
        },
      }),
    }),
    ScheduleModule.forRoot(),
    PrismaModule,
    UserModule,
    InventoryModule,
    OrderModule,
    JobsModule,
    SchedulersModule,
    EventsModule,
    HealthModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
