import { Router } from 'express';
import authRoutes from './auth.routes.js';
import ventaRoutes from './venta.routes.js';
import notificacionRoutes from './notificacion.routes.js';
import sucursalRoutes from './sucursal.routes.js';
import dispositivoRoutes from './dispositivo.routes.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ success: true, message: 'Yape Control API operativa' });
});

router.use('/auth', authRoutes);
router.use('/ventas', ventaRoutes);
router.use('/notificaciones', notificacionRoutes);
router.use('/sucursales', sucursalRoutes);
router.use('/dispositivos', dispositivoRoutes);

export default router;
