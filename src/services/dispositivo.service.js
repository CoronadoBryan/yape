import prisma from '../config/database.js';
import dispositivoRepository from '../repositories/dispositivo.repository.js';
import licenciaRepository from '../repositories/licencia.repository.js';
import AppError from '../utils/AppError.js';

const dispositivoService = {
  list(empresaId) {
    return dispositivoRepository.findAllByEmpresa(empresaId);
  },

  async register({ empresaId, licenciaId, uuid, nombre, tipo, androidId, fcmToken }) {
    const licencia = await prisma.licencia.findFirst({
      where: { id: licenciaId, empresaId, activa: true },
    });

    if (!licencia) {
      throw new AppError('Licencia no encontrada o inactiva', 404);
    }

    if (licencia.fechaFin < new Date()) {
      throw new AppError('Licencia expirada', 403);
    }

    const dispositivoExistente = await dispositivoRepository.findByUuid(uuid);

    if (dispositivoExistente) {
      if (dispositivoExistente.empresaId !== empresaId) {
        throw new AppError('Dispositivo registrado en otra empresa', 409);
      }

      return dispositivoRepository.update(dispositivoExistente.id, {
        nombre,
        tipo,
        androidId,
        fcmToken,
        licenciaId,
        activo: true,
        ultimoPing: new Date(),
      });
    }

    const dispositivosActivos = await licenciaRepository.countDispositivosActivos(licenciaId);

    if (dispositivosActivos >= licencia.maxDispositivos) {
      throw new AppError('Límite de dispositivos alcanzado', 403);
    }

    return dispositivoRepository.create({
      empresaId,
      licenciaId,
      uuid,
      nombre,
      tipo,
      androidId,
      fcmToken,
      ultimoPing: new Date(),
    });
  },

  async update(id, empresaId, data) {
    const dispositivo = await dispositivoRepository.findByIdAndEmpresa(id, empresaId);

    if (!dispositivo) {
      throw new AppError('Dispositivo no encontrado', 404);
    }

    return dispositivoRepository.update(id, data);
  },

  async getLicenciaIdFromDispositivo(dispositivoId, empresaId) {
    const dispositivo = await dispositivoRepository.findByIdAndEmpresa(dispositivoId, empresaId);

    if (!dispositivo) {
      throw new AppError('Dispositivo no autorizado', 401);
    }

    return dispositivo.licenciaId;
  },
};

export default dispositivoService;
