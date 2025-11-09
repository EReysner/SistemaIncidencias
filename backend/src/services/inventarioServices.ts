import { conexion } from "../config/database";
import { ResultSetHeader, RowDataPacket } from "mysql2";

export const obtenerComponentes = async (tipoComponente: string) => {
  try {
    const [results] = await conexion.query<RowDataPacket[]>(
      `SELECT * FROM ${tipoComponente}`
    );
    return results;
  } catch (err) {
    return { error: `No se pueden obtener los componentes ${tipoComponente}` };
  }
};

export const obtenerComponente = async (tipoComponente: string, id: number) => {
  try {
    const [results] = await conexion.query<RowDataPacket[]>(
      `SELECT * FROM ${tipoComponente} WHERE ID_${tipoComponente} = ?`,
      [id]
    );
    return results[0] || null;
  } catch (err) {
    return { error: `No se puede obtener el componente ${tipoComponente}` };
  }
};

export const obtenerComponentesAlmacen = async (tipoComponente: string) => {
  try {
    const [results] = await conexion.query<RowDataPacket[]>(
      `SELECT * FROM ${tipoComponente} WHERE estado = 'en_almacen'`
    );
    return results;
  } catch (err) {
    return { error: `No se pueden obtener los componentes ${tipoComponente}` };
  }
};

export const crearComponente = async (
  tipoComponente: string,
  componente: any
) => {
  try {
    const campos = Object.keys(componente).join(", ");
    const valores = Object.values(componente);
    const placeholders = valores.map(() => "?").join(", ");

    const [result] = await conexion.query<ResultSetHeader>(
      `INSERT INTO ${tipoComponente} (${campos}) VALUES (${placeholders})`,
      valores
    );
    console.log("Resultado de la inserción:", result);

    return { id: result.insertId, ...componente };
  } catch (err) {
    console.log("Error al crear componente:", err);
    return { error: `No se puede crear el componente ${tipoComponente}` };
  }
};

export const actualizarComponente = async (
  tipoComponente: string,
  id: number,
  componente: any
) => {
  try {
    const campos = Object.keys(componente)
      .map((campo) => `${campo} = ?`)
      .join(", ");
    const valores = Object.values(componente);

    const [result] = await conexion.query<ResultSetHeader>(
      `UPDATE ${tipoComponente} SET ${campos} WHERE ID_${tipoComponente} = ?`,
      [...valores, id]
    );

    return result.affectedRows > 0 ? componente : null;
  } catch (err) {
    return { error: `No se puede actualizar el componente ${tipoComponente}` };
  }
};

export const eliminarComponente = async (
  tipoComponente: string,
  id: number
) => {
  try {
    const [result] = await conexion.query<ResultSetHeader>(
      `DELETE FROM ${tipoComponente} WHERE ID_${tipoComponente} = ?`,
      [id]
    );
    return result.affectedRows > 0;
  } catch (err) {
    return { error: `No se puede eliminar el componente ${tipoComponente}` };
  }
};

export const obtenerInventarioCompleto = async () => {
  try {
    const componentes = [
      "almacenamiento",
      "cpu",
      "gpu",
      "ram",
      "fuente_poder",
      "placa_madre",
      "computadora",
      "impresora",
      "proyector",
    ];

    const inventario: Record<string, any> = {};

    for (const componente of componentes) {
      const [results] = await conexion.query<RowDataPacket[]>(
        `SELECT * FROM ${componente}`
      );
      inventario[componente] = results;
    }

    return inventario;
  } catch (err) {
    return { error: "No se puede obtener el inventario completo" };
  }
};
