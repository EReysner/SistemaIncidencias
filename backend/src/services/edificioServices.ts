import { conexion } from "../config/database";

export const obtenerEdificios = async () => {
  const [results] = await conexion.query("SELECT * FROM Edificio");
  return results;
};

export const agregarEdificio = async (nombre: string, ID_departamento: Number) => {
  const [results]: any = await conexion.query("INSERT INTO Edificio (Nombre, ID_departamento) VALUES (?, ?)", [nombre, ID_departamento]);

  const [newEdificio]: any[] = await conexion.query("SELECT * FROM Edificio WHERE ID_Edificio = ?", [results.insertId]);

  return newEdificio[0];  
};

export const modificarEdificio = async (id: any, nombre: string, nombreDep: string) => {
  const [results] = await conexion.query("UPDATE Edificio SET Nombre = ?, NombreDep = ? WHERE ID_Edificio = ?", [nombre, nombreDep, id]);
  return results;
};

export const borrarEdificio = async (id:any) => {
  const [results] = await conexion.query("DELETE FROM Edificio WHERE ID_Edificio = ?", [id]);
  return results;
};
