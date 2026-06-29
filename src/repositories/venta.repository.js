import prisma from '../config/database.js';

const ventaRepository = {
  create(data) {
    return prisma.venta.create({
      data,
      include: {
        sucursal: { select: { id: true, nombre: true } },
        dispositivo: { select: { id: true, nombre: true, tipo: true } },
      },
    });
  },

  findByIdAndEmpresa(id, empresaId) {
    return prisma.venta.findFirst({
      where: { id, empresaId },
      include: {
        sucursal: { select: { id: true, nombre: true } },
        dispositivo: { select: { id: true, nombre: true, tipo: true } },
        pago: {
          include: {
            notificacion: {
              select: {
                id: true,
                titulo: true,
                mensaje: true,
                remitente: true,
                fechaDetectada: true,
              },
            },
          },
        },
      },
    });
  },

  findManyByEmpresa(empresaId, { estado, sucursalId, page, limit }) {
    const where = { empresaId };

    if (estado) where.estado = estado;
    if (sucursalId) where.sucursalId = sucursalId;

    const skip = (page - 1) * limit;

    return prisma.$transaction([
      prisma.venta.findMany({
        where,
        skip,
        take: limit,
        orderBy: { fechaCreacion: 'desc' },
        include: {
          sucursal: { select: { id: true, nombre: true } },
          dispositivo: { select: { id: true, nombre: true, tipo: true } },
        },
      }),
      prisma.venta.count({ where }),
    ]);
  },

  findPendienteByMonto(empresaId, monto, tx = prisma) {
    return tx.venta.findFirst({
      where: {
        empresaId,
        estado: 'pendiente',
        monto,
      },
      orderBy: { fechaCreacion: 'asc' },
    });
  },

  marcarPagada(id, tx = prisma) {
    return tx.venta.update({
      where: { id },
      data: {
        estado: 'pagada',
        fechaPago: new Date(),
      },
    });
  },
};

export default ventaRepository;
