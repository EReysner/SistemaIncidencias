export interface Articulo {
  id_articulo: number;
  descripcion: string;
  precio: number;
  cantidad_en_almacen: number;
  fecha_caducidad: Date;
}

export type ArticuloNuevo = Omit<Articulo, "id_articulo">;
