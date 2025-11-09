import { z } from 'zod';

export const IncidenciaSchema = z.object({
  ID_Incidencia: z.number().int().positive(),
  Titulo: z.string().min(1).max(200),
  Usuario: z.number().int().positive(),
  Descripcion: z.string().optional(),
  Fecha_inicio: z.date(),
  Fecha_finalizacion: z.date().optional(),
  ID_equipo: z.number().int().positive(),
  ID_usuario: z.number().int().positive(),
  ID_aula: z.number().int().positive(),
  Evaluacion: z.number().min(0).max(10).optional(),
});

export type Incidencia = z.infer<typeof IncidenciaSchema>;