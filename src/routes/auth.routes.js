import { Router } from 'express';
import asyncHandler from '../utils/asyncHandler.js';
import validate from '../middlewares/validate.middleware.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import authController from '../controllers/auth.controller.js';
import { activateSchema, refreshSchema } from '../validators/auth.validator.js';

const router = Router();

router.post('/activate', validate(activateSchema), asyncHandler(authController.activate));
router.post('/refresh', authMiddleware, validate(refreshSchema), asyncHandler(authController.refresh));

export default router;
