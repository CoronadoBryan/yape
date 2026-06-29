import { verifyToken } from '../utils/jwt.js';
import AppError from '../utils/AppError.js';
import dispositivoRepository from '../repositories/dispositivo.repository.js';

const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header?.startsWith('Bearer ')) {
      throw new AppError('Token no proporcionado', 401);
    }

    const token = header.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded.empresaId || !decoded.dispositivoId || !decoded.tipo) {
      throw new AppError('Token inválido', 401);
    }

    const dispositivo = await dispositivoRepository.findByIdAndEmpresa(
      decoded.dispositivoId,
      decoded.empresaId
    );

    if (!dispositivo || !dispositivo.activo) {
      throw new AppError('Dispositivo no autorizado', 401);
    }

    req.auth = {
      empresaId: decoded.empresaId,
      dispositivoId: decoded.dispositivoId,
      tipo: decoded.tipo,
    };

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Token inválido o expirado', 401));
    }
    next(error);
  }
};

export default authMiddleware;
