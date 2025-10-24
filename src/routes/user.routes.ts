import { Router, Request, Response, NextFunction } from 'express';
import { UserController } from '../controllers/user.controller';
import {
  createUserValidation,
  updateUserValidation,
  idParamValidation,
  paginationValidation,
  searchValidation
} from '../middleware/validation';

const router = Router();
const userController = new UserController();

router.post(
  '/',
  createUserValidation,
  (req: Request, res: Response, next: NextFunction) => userController.createUser(req, res, next)
);

router.get(
  '/',
  paginationValidation,
  (req: Request, res: Response, next: NextFunction) => userController.getAllUsers(req, res, next)
);

router.get(
  '/search',
  searchValidation,
  (req: Request, res: Response, next: NextFunction) => userController.searchUsers(req, res, next)
);

router.get(
  '/:id',
  idParamValidation,
  (req: Request, res: Response, next: NextFunction) => userController.getUserById(req, res, next)
);

router.put(
  '/:id',
  [...idParamValidation, ...updateUserValidation],
  (req: Request, res: Response, next: NextFunction) => userController.updateUser(req, res, next)
);

router.delete(
  '/:id',
  idParamValidation,
  (req: Request, res: Response, next: NextFunction) => userController.deleteUser(req, res, next)
);

export default router;
