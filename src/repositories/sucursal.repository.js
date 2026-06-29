import prisma from '../config/database.js';

const sucursalRepository = {
  findAllByEmpresa(empresaId) {
    return prisma.sucursal.findMany({
      where: { empresaId },
      orderBy: { nombre: 'asc' },
    });
  },

  findByIdAndEmpresa(id, empresaId) {
    return prisma.sucursal.findFirst({
      where: { id, empresaId },
    });
  },

  create(data) {
    return prisma.sucursal.create({ data });
  },
};

export default sucursalRepository;
