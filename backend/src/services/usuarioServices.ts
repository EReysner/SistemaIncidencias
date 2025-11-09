import { conexion } from "../config/database";

export const obtenerUsuarios = async () => {
  try {
    const [results] = await conexion.query("SELECT * FROM Usuario");
    return results;
  } catch (err) {
    return { error: "No se pueden obtener los usuarios" };
  }
};

export const agregarUsuario = async (usuario: { nombre: string; email: string; tipoUsuario: string }) => {
  try {
    const [results] = await conexion.query("INSERT INTO Usuario SET ?", usuario);
    return results;
  } catch (err) {
    return { error: "No se puede agregar el usuario" };
  }
};

export const modificarUsuario = async (usuario: { idUsuario: number; nombre: string; email: string; tipoUsuario: string }) => {
  try {
    const [results] = await conexion.query(
      "UPDATE Usuario SET Nombre=?, Email=?, TipoUsuario=? WHERE ID_usuario=?",
      [usuario.nombre, usuario.email, usuario.tipoUsuario, usuario.idUsuario]
    );
    return results;
  } catch (err) {
    return { error: "No se puede modificar el usuario" };
  }
};

export const borrarUsuario = async (idUsuario: number) => {
  try {
    const [results] = await conexion.query("DELETE FROM Usuario WHERE ID_usuario = ?", [idUsuario]);
    return results;
  } catch (err) {
    return { error: "No se puede borrar el usuario" };
  }
};