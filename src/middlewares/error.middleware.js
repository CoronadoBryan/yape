import AppError from '../utils/AppError.js';
import env from '../config/env.js';

const errorMiddleware = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details && { errors: err.details }),
    });
  }

  if (err.code === 'P2002') {
    return res.status(409).json({
      success: false,
      message: 'Registro duplicado',
    });
  }

  console.error(err);

  res.status(500).json({
    success: false,
    message: env.NODE_ENV === 'production' ? 'Error interno del servidor' : err.message,
  });
};

export default errorMiddleware;
