import licenciaRepository from '../repositories/licencia.repository.js';
import dispositivoRepository from '../repositories/dispositivo.repository.js';
import { signToken } from '../utils/jwt.js';
import AppError from '../utils/AppError.js';

const authService = {
  async activate({ codigoLicencia, deviceUuid, nombreDispositivo, tipo, androidId, fcmToken }) {
    const licencia = await licenciaRepository.findByCodigo(codigoLicencia);

    if (!licencia) {
      throw new AppError('Licencia no encontrada', 404);
    }

    if (!licencia.activa) {
      throw new AppError('Licencia inactiva', 403);
    }

    if (licencia.fechaFin < new Date()) {
      throw new AppError('Licencia expirada', 403);
    }

    if (licencia.empresa.estado !== 'activa') {
      throw new AppError('Empresa suspendida o inactiva', 403);
    }

    const dispositivoExistente = await dispositivoRepository.findByUuid(deviceUuid);

    if (dispositivoExistente) {
      if (dispositivoExistente.empresaId !== licencia.empresaId) {
        throw new AppError('Este dispositivo ya está registrado en otra empresa', 409);
      }

      const dispositivo = await dispositivoRepository.update(dispositivoExistente.id, {
        nombre: nombreDispositivo,
        tipo,
        androidId,
        fcmToken,
        activo: true,
        licenciaId: licencia.id,
        ultimoPing: new Date(),
      });

      return this._buildAuthResponse(dispositivo);
    }

    const dispositivosActivos = await licenciaRepository.countDispositivosActivos(licencia.id);

    if (dispositivosActivos >= licencia.maxDispositivos) {
      throw new AppError('Límite de dispositivos alcanzado para esta licencia', 403);
    }

    const dispositivo = await dispositivoRepository.create({
      empresaId: licencia.empresaId,
      licenciaId: licencia.id,
      uuid: deviceUuid,
      androidId,
      nombre: nombreDispositivo,
      tipo,
      fcmToken,
      ultimoPing: new Date(),
    });

    return this._buildAuthResponse(dispositivo);
  },

  async refresh({ dispositivoId, empresaId, fcmToken }) {
    const dispositivo = await dispositivoRepository.findByIdAndEmpresa(dispositivoId, empresaId);

    if (!dispositivo || !dispositivo.activo) {
      throw new AppError('Dispositivo no autorizado', 401);
    }

    const updateData = { ultimoPing: new Date() };
    if (fcmToken) updateData.fcmToken = fcmToken;

    const actualizado = await dispositivoRepository.update(dispositivo.id, updateData);

    return this._buildAuthResponse(actualizado);
  },

  _buildAuthResponse(dispositivo) {
    const token = signToken({
      empresaId: dispositivo.empresaId,
      dispositivoId: dispositivo.id,
      tipo: dispositivo.tipo,
    });

    return {
      token,
      dispositivo: {
        id: dispositivo.id,
        uuid: dispositivo.uuid,
        nombre: dispositivo.nombre,
        tipo: dispositivo.tipo,
      },
    };
  },
};

export default authService;
