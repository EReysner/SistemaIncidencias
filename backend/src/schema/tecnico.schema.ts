import { z } from 'zod';

export const TecnicoSchema = z.object({
  ID_tecnico: z.number().int().positive(),
  Nombre: z.string().min(1).max(100),
  Email: z.string().email(),
  Calificacion: z.number().min(0).max(10),
});

export type Tecnico = z.infer<typeof TecnicoSchema>;