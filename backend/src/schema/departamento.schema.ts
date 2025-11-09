import { z } from 'zod';

export const DepartamentoSchema = z.object({
  NombreDep: z.string().min(1).max(100),
});

export type Departamento = z.infer<typeof DepartamentoSchema>;