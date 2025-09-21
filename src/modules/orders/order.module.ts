import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { InventoryModule } from '../inventory/inventory.module';
import { UserModule } from '../users/user.module';
import { PrismaModule } from '../../infra/database/prisma.module';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { PaymentSuccessConsumer } from './order.consumer';
import { CancelOrderJob } from './jobs/cancel-order.job';
import { OrderCreationOrchestrator } from '../../application/order-creation.orchestrator';
import { EventsModule } from '../../events/events.module';

@Module({
  imports: [
    PrismaModule,
    InventoryModule,
    UserModule,
    EventsModule,
    BullModule.registerQueue({ name: 'orders' }),
  ],
  controllers: [OrderController],
  providers: [
    OrderService,
    PaymentSuccessConsumer,
    CancelOrderJob,
    OrderCreationOrchestrator,
  ],
  exports: [OrderService],
})
export class OrderModule {}
