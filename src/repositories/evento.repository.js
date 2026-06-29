import prisma from '../config/database.js';

const eventoRepository = {
  create(data, tx = prisma) {
    return tx.evento.create({ data });
  },

  findByEmpresa(empresaId, limit = 50) {
    return prisma.evento.findMany({
      where: { empresaId },
      orderBy: { fecha: 'desc' },
      take: limit,
    });
  },
};

export default eventoRepository;
