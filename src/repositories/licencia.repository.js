import prisma from '../config/database.js';

const licenciaRepository = {
  findByCodigo(codigo) {
    return prisma.licencia.findUnique({
      where: { codigo },
      include: { empresa: true },
    });
  },

  countDispositivosActivos(licenciaId) {
    return prisma.dispositivo.count({
      where: { licenciaId, activo: true },
    });
  },
};

export default licenciaRepository;
