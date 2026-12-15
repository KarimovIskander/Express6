import { OrderItem } from '../models';

class OrderItemRepository {
  async findAll() {
    return OrderItem.findAll();
  }

  async findById(id: number) {
    return OrderItem.findByPk(id);
  }

  async create(data: {
    order_id: number;
    product_id: number;
    price_at_the_time: number;
    quantity: number;
  }) {
    return OrderItem.create(data);
  }

  async update(id: number, data: Partial<OrderItem>) {
    const item = await this.findById(id);
    if (item) {
      await item.update(data);
    }
    return item;
  }

  async delete(id: number) {
    const item = await this.findById(id);
    if (item) {
      await item.destroy();
    }
    return item;
  }
}

export default new OrderItemRepository();