import { z } from 'zod';

export const yapeNotificacionSchema = z.object({
  body: z.object({
    appOrigen: z.string().min(1).max(100).default('com.interbank.pe.yapeapp'),
    titulo: z.string().min(1).max(255),
    mensaje: z.string().min(1),
    monto: z.coerce.number().positive(),
    remitente: z.string().max(255).optional(),
  }),
});
