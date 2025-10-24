import { body, param, query, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const handleValidationErrors = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      error: 'Erreur de validation',
      details: errors.array()
    });
    return;
  }
  next();
};

export const createUserValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Le nom est requis')
    .isLength({ min: 1, max: 255 }).withMessage('Le nom doit contenir entre 1 et 255 caractères'),
  body('email')
    .trim()
    .notEmpty().withMessage('L\'email est requis')
    .isEmail().withMessage('L\'email doit être valide')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Le téléphone ne doit pas dépasser 50 caractères'),
  handleValidationErrors
];

export const updateUserValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 1, max: 255 }).withMessage('Le nom doit contenir entre 1 et 255 caractères'),
  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('L\'email doit être valide')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Le téléphone ne doit pas dépasser 50 caractères'),
  handleValidationErrors
];

export const idParamValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('L\'ID doit être un entier positif'),
  handleValidationErrors
];

export const paginationValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('La page doit être un entier positif'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('La limite doit être entre 1 et 100'),
  handleValidationErrors
];

export const searchValidation = [
  query('q')
    .trim()
    .notEmpty().withMessage('Le paramètre de recherche "q" est requis')
    .isLength({ min: 1 }).withMessage('Le terme de recherche ne peut pas être vide'),
  handleValidationErrors
];
