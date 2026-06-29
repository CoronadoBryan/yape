import sucursalRepository from '../repositories/sucursal.repository.js';

const sucursalService = {
  list(empresaId) {
    return sucursalRepository.findAllByEmpresa(empresaId);
  },

  create({ empresaId, nombre, direccion }) {
    return sucursalRepository.create({ empresaId, nombre, direccion });
  },
};

export default sucursalService;
