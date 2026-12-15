import { Request, Response } from 'express';
import reviewService from '../services/ReviewService';

class ReviewController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const review = await reviewService.create(req.body);
      res.status(201).json(review);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const reviews = await reviewService.getAll();
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getOne(req: Request, res: Response): Promise<void> {
    try {
      const review = await reviewService.getOne(Number(req.params.id));
      res.json(review);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const review = await reviewService.update(Number(req.params.id), req.body);
      res.json(review);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const result = await reviewService.delete(Number(req.params.id));
      res.json(result);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }
}

export default new ReviewController();