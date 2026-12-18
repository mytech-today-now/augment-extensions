import type { CreateOrderInput, Order } from './order.js';

export const ORDERS_REPOSITORY = Symbol('ORDERS_REPOSITORY');

export interface OrdersRepository {
  create(input: CreateOrderInput): Promise<Order>;
  findById(id: string): Promise<Order | undefined>;
}
