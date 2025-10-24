import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { AppError } from '../middleware/errorHandler';

const userService = new UserService();

export class UserController {
  async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, email, phone } = req.body;

      const emailExists = await userService.emailExists(email);
      if (emailExists) {
        throw new AppError(409, 'Un utilisateur avec cet email existe déjà');
      }

      const user = await userService.createUser({ name, email, phone });
      
      res.status(201).json({
        message: 'Utilisateur créé avec succès',
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      const result = await userService.getAllUsers(page, limit);
      
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const user = await userService.getUserById(id);

      if (!user) {
        throw new AppError(404, 'Utilisateur non trouvé');
      }

      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }

  async searchUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = req.query.q as string;
      const users = await userService.searchUsers(query);

      res.status(200).json({
        results: users,
        count: users.length
      });
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { name, email, phone } = req.body;

      const existingUser = await userService.getUserById(id);
      if (!existingUser) {
        throw new AppError(404, 'Utilisateur non trouvé');
      }

      if (email && email !== existingUser.email) {
        const emailExists = await userService.emailExists(email, id);
        if (emailExists) {
          throw new AppError(409, 'Un utilisateur avec cet email existe déjà');
        }
      }

      const user = await userService.updateUser(id, { name, email, phone });

      res.status(200).json({
        message: 'Utilisateur mis à jour avec succès',
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const deleted = await userService.deleteUser(id);

      if (!deleted) {
        throw new AppError(404, 'Utilisateur non trouvé');
      }

      res.status(200).json({
        message: 'Utilisateur supprimé avec succès'
      });
    } catch (error) {
      next(error);
    }
  }
}
