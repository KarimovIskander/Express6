import { Request, Response } from 'express';
import productService from '../services/ProductService';

class ProductController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const product = await productService.create(req.body);
      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const products = await productService.getAll();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getOne(req: Request, res: Response): Promise<void> {
    try {
      const product = await productService.getOne(Number(req.params.id));
      res.json(product);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const product = await productService.update(Number(req.params.id), req.body);
      res.json(product);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const result = await productService.delete(Number(req.params.id));
      res.json(result);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }
}

export default new ProductController();