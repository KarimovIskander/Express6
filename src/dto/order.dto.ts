import { Order } from '../models';

export class OrderDto {
  id: number;
  user_id: number;
  status: string;
  total_price: number;

  constructor(model: Order) {
    this.id = model.id;
    this.user_id = model.user_id;
    this.status = model.status;
    this.total_price = Number(model.total_price);
  }
}