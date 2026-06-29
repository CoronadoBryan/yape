import { Router } from 'express';
import asyncHandler from '../utils/asyncHandler.js';
import validate from '../middlewares/validate.middleware.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import requireDeviceType from '../middlewares/deviceType.middleware.js';
import dispositivoController from '../controllers/dispositivo.controller.js';
import { createDispositivoSchema } from '../validators/dispositivo.validator.js';

const router = Router();

router.use(authMiddleware);

router.get('/', requireDeviceType('supervisor'), asyncHandler(dispositivoController.list));

router.post(
  '/',
  requireDeviceType('supervisor'),
  validate(createDispositivoSchema),
  asyncHandler(dispositivoController.create)
);

export default router;
