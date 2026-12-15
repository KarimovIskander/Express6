import { Request, Response } from 'express';
import orderItemService from '../services/OrderItemService';

class OrderItemController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const item = await orderItemService.create(req.body);
      res.status(201).json(item);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const items = await orderItemService.getAll();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getOne(req: Request, res: Response): Promise<void> {
    try {
      const item = await orderItemService.getOne(Number(req.params.id));
      res.json(item);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const item = await orderItemService.update(Number(req.params.id), req.body);
      res.json(item);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const result = await orderItemService.delete(Number(req.params.id));
      res.json(result);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }
}

export default new OrderItemController();