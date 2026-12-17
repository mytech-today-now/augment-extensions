export interface CreateOrderInput {
  customerId: string;
  quantity: number;
}

export interface Order extends CreateOrderInput {
  id: string;
  createdAt: string;
}
