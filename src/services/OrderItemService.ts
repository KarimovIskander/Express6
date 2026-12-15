import orderItemRepository from '../repositories/OrderItemRepository';
import { OrderItemDto } from '../dto/orderItem.dto';

class OrderItemService {
  async getAll() {
    const items = await orderItemRepository.findAll();
    return items.map((i) => new OrderItemDto(i));
  }

  async getOne(id: number) {
    const item = await orderItemRepository.findById(id);
    if (!item) throw new Error('OrderItem not found');
    return new OrderItemDto(item);
  }

  async create(data: {
    order_id: number;
    product_id: number;
    price_at_the_time: number;
    quantity: number;
  }) {
    const item = await orderItemRepository.create(data);
    return new OrderItemDto(item);
  }

  async update(
    id: number,
    data: Partial<{
      order_id: number;
      product_id: number;
      price_at_the_time: number;
      quantity: number;
    }>
  ) {
    const item = await orderItemRepository.update(id, data);
    if (!item) throw new Error('OrderItem not found');
    return new OrderItemDto(item);
  }

  async delete(id: number) {
    const item = await orderItemRepository.delete(id);
    if (!item) throw new Error('OrderItem not found');
    return { message: 'OrderItem deleted successfully' };
  }
}

export default new OrderItemService();