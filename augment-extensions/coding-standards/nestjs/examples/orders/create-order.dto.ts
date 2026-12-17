import { IsInt, IsUUID, Min } from 'class-validator';
import type { CreateOrderInput } from './order.js';

export class CreateOrderDto implements CreateOrderInput {
  @IsUUID()
  customerId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;
}
