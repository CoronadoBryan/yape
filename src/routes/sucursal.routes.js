import { Router } from 'express';
import asyncHandler from '../utils/asyncHandler.js';
import validate from '../middlewares/validate.middleware.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import requireDeviceType from '../middlewares/deviceType.middleware.js';
import sucursalController from '../controllers/sucursal.controller.js';
import { createSucursalSchema } from '../validators/sucursal.validator.js';

const router = Router();

router.use(authMiddleware);

router.get('/', asyncHandler(sucursalController.list));

router.post(
  '/',
  requireDeviceType('supervisor'),
  validate(createSucursalSchema),
  asyncHandler(sucursalController.create)
);

export default router;
