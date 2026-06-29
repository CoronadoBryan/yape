import ventaService from '../services/venta.service.js';

const ventaController = {
  async create(req, res) {
    const { body } = req.validated;
    const venta = await ventaService.create({
      empresaId: req.auth.empresaId,
      dispositivoId: req.auth.dispositivoId,
      ...body,
    });

    res.status(201).json({ success: true, data: venta });
  },

  async list(req, res) {
    const { query } = req.validated;
    const result = await ventaService.list(req.auth.empresaId, query);

    res.status(200).json({ success: true, ...result });
  },

  async getById(req, res) {
    const { params } = req.validated;
    const venta = await ventaService.getById(params.id, req.auth.empresaId);

    res.status(200).json({ success: true, data: venta });
  },
};

export default ventaController;
