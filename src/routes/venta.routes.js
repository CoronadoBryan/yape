import { Router } from 'express';
import asyncHandler from '../utils/asyncHandler.js';
import validate from '../middlewares/validate.middleware.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import requireDeviceType from '../middlewares/deviceType.middleware.js';
import ventaController from '../controllers/venta.controller.js';
import {
  createVentaSchema,
  listVentasSchema,
  getVentaSchema,
} from '../validators/venta.validator.js';

const router = Router();

router.use(authMiddleware);

router.post(
  '/',
  requireDeviceType('vendedor', 'supervisor'),
  validate(createVentaSchema),
  asyncHandler(ventaController.create)
);

router.get('/', validate(listVentasSchema), asyncHandler(ventaController.list));

router.get('/:id', validate(getVentaSchema), asyncHandler(ventaController.getById));

export default router;
