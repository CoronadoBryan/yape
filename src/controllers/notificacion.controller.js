import notificacionService from '../services/notificacion.service.js';

const notificacionController = {
  async recibirYape(req, res) {
    const { body } = req.validated;
    const result = await notificacionService.procesarYape({
      empresaId: req.auth.empresaId,
      dispositivoId: req.auth.dispositivoId,
      ...body,
    });

    res.status(201).json({ success: true, data: result });
  },
};

export default notificacionController;
