export interface Personal {
  id_personal: number;
  nombre: string;
  direccion: string;
  telefono: string;
  estatus: string;
}

export type PersonalNuevo = Omit<Personal, "id_personal">;
