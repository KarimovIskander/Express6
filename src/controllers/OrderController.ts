import { Request, Response } from 'express';
import orderService from '../services/OrderService';

class OrderController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const order = await orderService.create(req.body);
      res.status(201).json(order);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const orders = await orderService.getAll();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getOne(req: Request, res: Response): Promise<void> {
    try {
      const order = await orderService.getOne(Number(req.params.id));
      res.json(order);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const order = await orderService.update(Number(req.params.id), req.body);
      res.json(order);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const result = await orderService.delete(Number(req.params.id));
      res.json(result);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }
}

export default new OrderController();