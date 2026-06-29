import AppError from '../utils/AppError.js';

const requireDeviceType = (...tiposPermitidos) => (req, res, next) => {
  if (!req.auth) {
    return next(new AppError('No autenticado', 401));
  }

  if (!tiposPermitidos.includes(req.auth.tipo)) {
    return next(new AppError('Tipo de dispositivo no autorizado para esta operación', 403));
  }

  next();
};

export default requireDeviceType;
