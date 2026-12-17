import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import type { CreateOrderInput, Order } from './order.js';
import type { OrdersRepository } from './orders.repository.js';

@Injectable()
export class InMemoryOrdersRepository implements OrdersRepository {
  private readonly orders = new Map<string, Order>();

  async create(input: CreateOrderInput): Promise<Order> {
    const order: Order = {
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
    };
    this.orders.set(order.id, order);
    return order;
  }

  async findById(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }
}
