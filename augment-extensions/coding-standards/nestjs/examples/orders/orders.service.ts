import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { CreateOrderInput, Order } from './order.js';
import { ORDERS_REPOSITORY } from './orders.repository.js';
import type { OrdersRepository } from './orders.repository.js';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ORDERS_REPOSITORY)
    private readonly orders: OrdersRepository,
  ) {}

  create(input: CreateOrderInput): Promise<Order> {
    return this.orders.create(input);
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orders.findById(id);
    if (!order) throw new NotFoundException('Order was not found');
    return order;
  }
}
