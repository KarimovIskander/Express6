import { Order } from '../models';

class OrderRepository {
  async findAll() {
    return Order.findAll();
  }

  async findById(id: number) {
    return Order.findByPk(id);
  }

  async create(data: { user_id: number; status?: string; total_price?: number }) {
    return Order.create(data);
  }

  async update(id: number, data: Partial<Order>) {
    const order = await this.findById(id);
    if (order) {
      await order.update(data);
    }
    return order;
  }

  async delete(id: number) {
    const order = await this.findById(id);
    if (order) {
      await order.destroy();
    }
    return order;
  }
}

export default new OrderRepository();