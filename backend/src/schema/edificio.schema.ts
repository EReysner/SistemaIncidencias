import { z } from 'zod';

export const EdificioSchema = z.object({
  ID_Edificio: z.number().int().positive(),
  NombreDep: z.string().min(1).max(100),
});

export type Edificio = z.infer<typeof EdificioSchema>;