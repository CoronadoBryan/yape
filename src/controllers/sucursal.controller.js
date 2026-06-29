import sucursalService from '../services/sucursal.service.js';

const sucursalController = {
  async list(req, res) {
    const sucursales = await sucursalService.list(req.auth.empresaId);
    res.status(200).json({ success: true, data: sucursales });
  },

  async create(req, res) {
    const { body } = req.validated;
    const sucursal = await sucursalService.create({
      empresaId: req.auth.empresaId,
      ...body,
    });

    res.status(201).json({ success: true, data: sucursal });
  },
};

export default sucursalController;
