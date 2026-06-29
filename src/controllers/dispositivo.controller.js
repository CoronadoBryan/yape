import dispositivoService from '../services/dispositivo.service.js';

const dispositivoController = {
  async list(req, res) {
    const dispositivos = await dispositivoService.list(req.auth.empresaId);
    res.status(200).json({ success: true, data: dispositivos });
  },

  async create(req, res) {
    const { body } = req.validated;
    const licenciaId = await dispositivoService.getLicenciaIdFromDispositivo(
      req.auth.dispositivoId,
      req.auth.empresaId
    );

    const dispositivo = await dispositivoService.register({
      empresaId: req.auth.empresaId,
      licenciaId,
      ...body,
    });

    res.status(201).json({ success: true, data: dispositivo });
  },
};

export default dispositivoController;
