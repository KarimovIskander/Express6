import { Request, Response } from 'express';
import userService from '../services/UserService';

class UserController {
  async registration(req: Request, res: Response): Promise<void> {
    try {
      const { email, password, first_name, last_name, avatar } = req.body;
      if (!email || !password) {
        res.status(400).json({ message: 'Не корректно указаны email или пароль!' });
        return;
      }
      const data = await userService.registration(email, password, first_name, last_name, avatar);
      res.json(data);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const data = await userService.login(email, password);
      res.json(data);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }

  async activate(req: Request, res: Response): Promise<void> {
    try {
      const link = String(req.params.link);
      const user = await userService.activate(link);
      res.json(user);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }

  async forgotPassword(req: Request, res: Response): Promise<void> {
    try {
      const message = await userService.forgotPassword(req.body.email);
      res.status(200).json({ message });
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async resetPassword(req: Request, res: Response): Promise<void> {
    try {
      const token = String(req.params.token);
      const message = await userService.resetPassword(token, req.body.password);
      res.status(200).json({ message });
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  }

  async check(req: Request, res: Response): Promise<void> {
    res.json({ message: 'All correct!' });
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const user = await userService.create(req.body);
      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const users = await userService.getAll();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getOne(req: Request, res: Response): Promise<void> {
    try {
      const user = await userService.getOne(Number(req.params.id));
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const user = await userService.update(Number(req.params.id), req.body);
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const result = await userService.delete(Number(req.params.id));
      res.json(result);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }
}

export default new UserController();