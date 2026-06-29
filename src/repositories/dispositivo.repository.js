import prisma from '../config/database.js';

const dispositivoRepository = {
  findByUuid(uuid) {
    return prisma.dispositivo.findUnique({
      where: { uuid },
      include: { licencia: true, empresa: true },
    });
  },

  findByIdAndEmpresa(id, empresaId) {
    return prisma.dispositivo.findFirst({
      where: { id, empresaId },
    });
  },

  findAllByEmpresa(empresaId) {
    return prisma.dispositivo.findMany({
      where: { empresaId },
      orderBy: { id: 'desc' },
      select: {
        id: true,
        uuid: true,
        nombre: true,
        tipo: true,
        activo: true,
        ultimoPing: true,
        fcmToken: true,
      },
    });
  },

  create(data) {
    return prisma.dispositivo.create({ data });
  },

  update(id, data) {
    return prisma.dispositivo.update({ where: { id }, data });
  },

  updateUltimoPing(id) {
    return prisma.dispositivo.update({
      where: { id },
      data: { ultimoPing: new Date() },
    });
  },
};

export default dispositivoRepository;
