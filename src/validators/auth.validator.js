import { z } from 'zod';

export const activateSchema = z.object({
  body: z.object({
    codigoLicencia: z.string().min(1).max(50),
    deviceUuid: z.string().uuid(),
    nombreDispositivo: z.string().min(1).max(255),
    tipo: z.enum(['receptor', 'vendedor', 'supervisor']).default('receptor'),
    androidId: z.string().max(100).optional(),
    fcmToken: z.string().max(500).optional(),
  }),
});

export const refreshSchema = z.object({
  body: z.object({
    fcmToken: z.string().max(500).optional(),
  }),
});
