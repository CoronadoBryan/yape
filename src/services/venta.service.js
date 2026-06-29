import ventaRepository from '../repositories/venta.repository.js';
import sucursalRepository from '../repositories/sucursal.repository.js';
import AppError from '../utils/AppError.js';

const ventaService = {
  async create({ empresaId, dispositivoId, codigoOperacion, monto, sucursalId }) {
    if (sucursalId) {
      const sucursal = await sucursalRepository.findByIdAndEmpresa(sucursalId, empresaId);
      if (!sucursal) {
        throw new AppError('Sucursal no encontrada', 404);
      }
    }

    return ventaRepository.create({
      empresaId,
      dispositivoId,
      codigoOperacion,
      monto,
      sucursalId,
    });
  },

  async getById(id, empresaId) {
    const venta = await ventaRepository.findByIdAndEmpresa(id, empresaId);

    if (!venta) {
      throw new AppError('Venta no encontrada', 404);
    }

    return venta;
  },

  async list(empresaId, filters) {
    const [ventas, total] = await ventaRepository.findManyByEmpresa(empresaId, filters);

    return {
      data: ventas,
      pagination: {
        page: filters.page,
        limit: filters.limit,
        total,
        totalPages: Math.ceil(total / filters.limit),
      },
    };
  },
};

export default ventaService;
