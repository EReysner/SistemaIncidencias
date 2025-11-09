import { z } from 'zod';

export const EquipoSchema = z.object({
  ID_Equipo: z.number().int().positive(),
  Nombre: z.string().min(1).max(100),
  Descripcion: z.string().optional(),
  ID_edificio: z.number().int().positive(),
  ID_aula: z.number().int().positive(),
  marca: z.string().min(1).max(50),
  modelo: z.string().min(1).max(50),
  sistema_operativo: z.string().min(1).max(50),
  estado: z.enum(['Operativo', 'En mantenimiento', 'Fuera de servicio']),
  fecha_instalacion: z.date(),
  fecha_ultimo_mantenimiento: z.date().optional(),
});

export type Equipo = z.infer<typeof EquipoSchema>;