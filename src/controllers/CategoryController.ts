import { Request, Response } from 'express';
import categoryService from '../services/CategoryService';

class CategoryController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const category = await categoryService.create(req.body);
      res.status(201).json(category);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const categories = await categoryService.getAll();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getOne(req: Request, res: Response): Promise<void> {
    try {
      const category = await categoryService.getOne(Number(req.params.id));
      res.json(category);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const category = await categoryService.update(Number(req.params.id), req.body);
      res.json(category);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const result = await categoryService.delete(Number(req.params.id));
      res.json(result);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }
}

export default new CategoryController();