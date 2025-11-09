import { z } from 'zod';

export const UsuarioSchema = z.object({
  ID_usuario: z.number().int().positive(),
  Nombre: z.string().min(1).max(100),
  Email: z.string().email(),
  TipoUsuario: z.enum(['Estudiante', 'Profesor', 'Administrativo']),
});

export type Usuario = z.infer<typeof UsuarioSchema>;