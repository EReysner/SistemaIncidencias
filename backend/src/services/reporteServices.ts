import { conexion } from "../config/database";

export const obtenerReportes = async () => {
  try {
    const [results] = await conexion.query("SELECT * FROM Reporte");
    return results;
  } catch (err) {
    return { error: "No se pueden obtener los reportes" };
  }
};

export const agregarReporte = async (reporte: any) => {
  try {
    const [results] = await conexion.query("INSERT INTO Reporte SET ?", reporte);
    return results;
  } catch (err) {
    return { error: "No se puede agregar el reporte" };
  }
};

export const modificarReporte = async (reporte: any) => {
  try {
    const [results] = await conexion.query("UPDATE Reporte SET ? WHERE ID_reporte = ?", [reporte, reporte.ID_reporte]);
    return results;
  } catch (err) {
    return { error: "No se puede modificar el reporte" };
  }
};

export const borrarReporte = async (idReporte: number) => {
  try {
    const [results] = await conexion.query("DELETE FROM Reporte WHERE ID_reporte = ?", idReporte);
    return results;
  } catch (err) {
    return { error: "No se puede borrar el reporte" };
  }
};