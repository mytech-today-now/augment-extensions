import { Module } from '@nestjs/common';
import { InMemoryOrdersRepository } from './in-memory-orders.repository.js';
import { ORDERS_REPOSITORY } from './orders.repository.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  controllers: [OrdersController],
  providers: [
    OrdersService,
    {
      provide: ORDERS_REPOSITORY,
      useClass: InMemoryOrdersRepository,
    },
  ],
})
export class OrdersModule {}
