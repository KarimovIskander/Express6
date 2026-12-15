import orderRepository from '../repositories/OrderRepository';
import { OrderDto } from '../dto/order.dto';

class OrderService {
  async getAll() {
    const orders = await orderRepository.findAll();
    return orders.map((o) => new OrderDto(o));
  }

  async getOne(id: number) {
    const order = await orderRepository.findById(id);
    if (!order) throw new Error('Order not found');
    return new OrderDto(order);
  }

  async create(data: { user_id: number; status?: string; total_price?: number }) {
    const order = await orderRepository.create(data);
    return new OrderDto(order);
  }

  async update(id: number, data: Partial<{ user_id: number; status: string; total_price: number }>) {
    const order = await orderRepository.update(id, data);
    if (!order) throw new Error('Order not found');
    return new OrderDto(order);
  }

  async delete(id: number) {
    const order = await orderRepository.delete(id);
    if (!order) throw new Error('Order not found');
    return { message: 'Order deleted successfully' };
  }
}

export default new OrderService();