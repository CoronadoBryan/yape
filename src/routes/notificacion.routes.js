import { Router } from 'express';
import asyncHandler from '../utils/asyncHandler.js';
import validate from '../middlewares/validate.middleware.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import requireDeviceType from '../middlewares/deviceType.middleware.js';
import notificacionController from '../controllers/notificacion.controller.js';
import { yapeNotificacionSchema } from '../validators/notificacion.validator.js';

const router = Router();

router.post(
  '/yape',
  authMiddleware,
  requireDeviceType('receptor'),
  validate(yapeNotificacionSchema),
  asyncHandler(notificacionController.recibirYape)
);

export default router;
