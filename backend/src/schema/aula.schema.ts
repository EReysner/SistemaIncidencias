import { z } from 'zod';

export const AulaSchema = z.object({
  ID_aula: z.number().int().positive(),
  nombre: z.string().min(1).max(100),
  ID_edificio: z.number().int().positive(),
  encargado: z.string().min(1).max(100).optional(),
  descripcion: z.string().optional(),
});

export type Aula = z.infer<typeof AulaSchema>;