import { conexion } from "../config/database";

export const obtenerDepartamentos = async () => {
  try {
    const [results] = await conexion.query("SELECT * FROM Departamento");
    return results;
  } catch (err) {
    return { error: "No se pueden obtener los departamentos" };
  }
};

export const agregarDepartamento = async (departamento: { nombre: string; descripcion: string }) => {
  try {
    const [results] = await conexion.query("INSERT INTO Departamento SET ?", departamento);
    return results;
  } catch (err) {
    return { error: "No se puede agregar el departamento" };
  }
};

export const modificarDepartamento = async (departamento: { idDepartamento: number; nombre: string; descripcion: string }) => {
  try {
    const [results] = await conexion.query(
      "UPDATE Departamento SET Nombre=?, Descripcion=? WHERE ID_Departamento=?",
      [departamento.nombre, departamento.descripcion, departamento.idDepartamento]
    );
    return results;
  } catch (err) {
    return { error: "No se puede modificar el departamento" };
  }
};

export const borrarDepartamento = async (idDepartamento: number) => {
  try {
    const [results] = await conexion.query("DELETE FROM Departamento WHERE ID_Departamento = ?", [idDepartamento]);
    return results;
  } catch (err) {
    return { error: "No se puede borrar el departamento" };
  }
};