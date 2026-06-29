import { z } from 'zod';

export const createDispositivoSchema = z.object({
  body: z.object({
    uuid: z.string().uuid(),
    nombre: z.string().min(1).max(255),
    tipo: z.enum(['receptor', 'vendedor', 'supervisor']),
    androidId: z.string().max(100).optional(),
    fcmToken: z.string().max(500).optional(),
  }),
});

export const updateDispositivoSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  body: z.object({
    nombre: z.string().min(1).max(255).optional(),
    fcmToken: z.string().max(500).optional(),
    activo: z.boolean().optional(),
  }),
});
