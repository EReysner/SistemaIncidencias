export interface Cliente {
  id_cliente: number;
  nombre: string;
  direccion: string;
  telefono: string;
  correo_electronico: string;
  ciudad: string;
}

export type ClienteNuevo = Omit<Cliente, "id_cliente">;
