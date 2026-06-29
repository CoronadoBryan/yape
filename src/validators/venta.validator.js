import { z } from 'zod';

export const createVentaSchema = z.object({
  body: z.object({
    codigoOperacion: z.string().min(1).max(50),
    monto: z.coerce.number().positive(),
    sucursalId: z.coerce.number().int().positive().optional(),
  }),
});

export const listVentasSchema = z.object({
  query: z.object({
    estado: z.enum(['pendiente', 'pagada', 'cancelada']).optional(),
    sucursalId: z.coerce.number().int().positive().optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(20),
  }),
});

export const getVentaSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
});
