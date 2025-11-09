import { conexion } from "../config/database";

export const crearProblema = async (problema: {
  error_conocido: string;
  departamento: number;
  fecha_solicitud: string;
  estatus: string;
  fecha_terminacion?: string;
  solucion?: string;
}) => {
  try {
    console.log("Datos recibidos en crearProblema:", problema); 
    const [results] = await conexion.query(
      "INSERT INTO problemas (error_conocido, id_departamento, fecha_solicitud, estatus, fecha_terminacion, solucion) VALUES (?, ?, ?, ?, ?, ?)",
      [
        problema.error_conocido,
        problema.departamento,
        problema.fecha_solicitud,
        problema.estatus,
        problema.fecha_terminacion || null,
        problema.solucion || null,
      ]
    );
    console.log("Resultado de la inserción:", results); 
    return results;
  } catch (err) {
    console.error("Error en crearProblema:", err); 
    return { error: "No se puede crear el problema" };
  }
};

export const obtenerProblemas = async () => {
  try {
    const [results] = await conexion.query("SELECT * FROM problemas");
    return results;
  } catch (err) {
    console.error("Error en obtenerProblemas:", err);
    return [];
  }
};

export const eliminarProblema = async (id: number) => {
  try {
    const [results] = await conexion.query(
      "DELETE FROM problemas WHERE id_problema = ?",
      [id]
    );
    return results;
  } catch (err) {
    console.error("Error en eliminarProblema:", err);
    return { error: "No se pudo eliminar el problema" };
  }
};

export const actualizarProblema = async (id: number, problema: any) => {
  try {
    const [results] = await conexion.query(
      "UPDATE problemas SET error_conocido=?, id_departamento=?, fecha_solicitud=?, estatus=?, fecha_terminacion=?, solucion=? WHERE id_problema=?",
      [
        problema.error_conocido,
        problema.id_departamento,
        problema.fecha_solicitud,
        problema.estatus,
        problema.fecha_terminacion || null,
        problema.solucion || null,
        id
      ]
    );
    return results;
  } catch (err) {
    console.error("Error en actualizarProblema:", err);
    return { error: "No se pudo actualizar el problema" };
  }
};

export const obtenerProblemaPorId = async (id: number) => {
  try {
    const [results]: [any[], any] = await conexion.query(
      "SELECT * FROM problemas WHERE id_problema = ?",
      [id]
    );
    return results[0];
  } catch (err) {
    console.error("Error en obtenerProblemaPorId:", err);
    return null;
  }
}