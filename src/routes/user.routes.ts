import { Router } from 'express';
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
  (req, res, next) => userController.createUser(req, res, next)
);

router.get(
  '/',
  paginationValidation,
  (req, res, next) => userController.getAllUsers(req, res, next)
);

router.get(
  '/search',
  searchValidation,
  (req, res, next) => userController.searchUsers(req, res, next)
);

router.get(
  '/:id',
  idParamValidation,
  (req, res, next) => userController.getUserById(req, res, next)
);

router.put(
  '/:id',
  [...idParamValidation, ...updateUserValidation],
  (req, res, next) => userController.updateUser(req, res, next)
);

router.delete(
  '/:id',
  idParamValidation,
  (req, res, next) => userController.deleteUser(req, res, next)
);

export default router;
