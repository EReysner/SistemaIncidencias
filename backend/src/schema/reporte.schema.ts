import { z } from 'zod';

export const ReporteSchema = z.object({
  ID_reporte: z.number().int().positive(),
  fecha_generacion: z.date(),
  ID_tecnico: z.number().int().positive(),
  estado: z.enum(['Pendiente', 'En proceso', 'Resuelto']),
  descripcion: z.string().optional(),
  fecha_resolucion: z.date().optional(),
  comentarios: z.string().optional(),
});

export type Reporte = z.infer<typeof ReporteSchema>;