export interface Registro {
  id_registro: number;
  id_personal: number;
  fecha: Date;
  hora: string;
  movimiento: string;
}

export type RegistroNuevo = Omit<Registro, "id_registro">;
