export interface Venta {
  id_venta: number;
  id_articulo: number;
  id_cliente: number;
  cantidad: number;
  precio: number;
  iva: number;
  subtotal: number;
  total: number;
  fecha_venta: Date;
}

export type VentaNueva = Omit<Venta, "id_venta">;