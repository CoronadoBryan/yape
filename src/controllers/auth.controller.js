import authService from '../services/auth.service.js';

const authController = {
  async activate(req, res) {
    const { body } = req.validated;
    const result = await authService.activate(body);

    res.status(200).json({
      success: true,
      token: result.token,
      dispositivo: result.dispositivo,
    });
  },

  async refresh(req, res) {
    const { body } = req.validated;
    const result = await authService.refresh({
      dispositivoId: req.auth.dispositivoId,
      empresaId: req.auth.empresaId,
      fcmToken: body.fcmToken,
    });

    res.status(200).json({
      success: true,
      token: result.token,
      dispositivo: result.dispositivo,
    });
  },
};

export default authController;
