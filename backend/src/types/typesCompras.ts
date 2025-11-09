export interface Compra {
  id_compra: number;
  id_articulo: number;
  cantidad: number;
  precio: number;
  iva: number;
  subtotal: number;
  total: number;
  fecha_compra: Date;
}

export type CompraNueva = Omit<Compra, "id_compra">;
