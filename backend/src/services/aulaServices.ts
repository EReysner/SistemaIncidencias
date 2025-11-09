import { conexion } from "../config/database";

export const obtenerAulas = async () => {
  try {
    const [results] = await conexion.query("SELECT * FROM Aula");
    return results;
  } catch (err) {
    return { error: "No se pueden obtener las aulas" };
  }
};

export const obtenerAulasPorEdificio = async (idEdificio: number) => {
  try {
    const [results] = await conexion.query("SELECT * FROM Aula WHERE ID_edificio = ?", [idEdificio]);
    return results;
  } catch (err) {
    return { error: `No se pueden obtener las aulas del edificio ${idEdificio}` };
  }
};

export const agregarAula = async (aula: { nombre: string; idEdificio: number; encargado: string; descripcion: string }) => {
  try {
    const [results] = await conexion.query("INSERT INTO Aula SET ?", aula);
    return results;
  } catch (err) {
    return { error: "No se puede agregar el aula" };
  }
};

export const modificarAula = async (
  idAula: number,
  nombre: string,
  ID_edificio: number,
  encargado: string,
  descripcion: string
) => {
  try {
    console.log("Actualizando aula en la base de datos:", {
      idAula,
      nombre,
      ID_edificio,
      encargado,
      descripcion,
    });

    const [results] = await conexion.query(
      "UPDATE Aula SET nombre = ?, ID_edificio = ?, encargado = ?, descripcion = ? WHERE ID_aula = ?",
      [nombre, ID_edificio, encargado, descripcion, idAula]
    );

    return results;
  } catch (err) {
    console.error("Error al modificar el aula en la base de datos:", err);
    return { error: "No se puede modificar el aula" };
  }
};

export const borrarAula = async (idAula: number) => {
  try {
    const [results] = await conexion.query("DELETE FROM Aula WHERE ID_aula = ?", [idAula]);
    return results;
  } catch (err) {
    return { error: "No se puede borrar el aula" };
  }
};