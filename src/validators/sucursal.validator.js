import { z } from 'zod';

export const createSucursalSchema = z.object({
  body: z.object({
    nombre: z.string().min(1).max(255),
    direccion: z.string().max(500).optional(),
  }),
});
