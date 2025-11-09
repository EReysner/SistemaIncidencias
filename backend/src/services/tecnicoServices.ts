import { conexion } from "../config/database";

export const obtenerTecnicos = async () => {
  try {
    const [results] = await conexion.query("SELECT * FROM Tecnicos");
    return results;
  } catch (err) {
    return { error: "No se pueden obtener los técnicos" };
  }
};

export const agregarTecnico = async (tecnico: {
  nombre: string;
  email: string;
  calificacion: number;
}) => {
  try {
    const [results] = await conexion.query(
      "INSERT INTO Tecnicos SET ?",
      tecnico
    );
    return results;
  } catch (err) {
    return { error: "No se puede agregar el técnico" };
  }
};

export const modificarTecnico = async (tecnico: {
  ID_tecnico: number;
  Nombre: string;
  Especialidad: string;
  Email: string;
  Calificacion: number;
}) => {
  try {
    const [results] = await conexion.query(
      "UPDATE Tecnicos SET Nombre=?, Especialidad=?, Email=?, Calificacion=? WHERE ID_tecnico=?",
      [
        tecnico.Nombre,
        tecnico.Especialidad,
        tecnico.Email,
        tecnico.Calificacion,
        tecnico.ID_tecnico,
      ]
    );
    return results;
  } catch (err) {
    return { error: "No se puede modificar el técnico" };
  }
};

export const borrarTecnico = async (ID_tecnico: number) => {
  try {
    const [results] = await conexion.query(
      "DELETE FROM Tecnicos WHERE ID_tecnico = ?",
      [ID_tecnico]
    );
    return results;
  } catch (err) {
    return { error: "No se puede borrar el técnico" };
  }
};

export const obtenerCalificacionTecnico = async (idTecnico: number) => {
  try {
    const [rows] = await conexion.query(
      `SELECT ROUND(AVG(Evaluacion), 2) AS calificacion
       FROM incidencias
       WHERE ID_tecnico = ? AND Evaluacion IS NOT NULL`,
      [idTecnico]
    ) as [Array<{ calificacion: number | null }>, any];
    // Si no hay incidencias calificadas, regresa 0
    return rows[0]?.calificacion ?? 0;
  } catch (err) {
    console.error("Error al obtener calificación del técnico:", err);
    return 0;
  }
};

