import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message
    });
  }

  if (err.message.includes('duplicate key value violates unique constraint')) {
    return res.status(409).json({
      error: 'Un utilisateur avec cet email existe déjà'
    });
  }

  console.error('Erreur non gérée:', err);
  
  return res.status(500).json({
    error: 'Erreur interne du serveur'
  });
};

export const notFoundHandler = (_req: Request, res: Response) => {
  res.status(404).json({
    error: 'Route non trouvée'
  });
};
