import { conexion } from "../config/database";

export const obtenerSolicitudes = async () => {
  try {
    const [results] = await conexion.query("SELECT * FROM solicitud");
    return results;
  } catch (err) {
    return { error: "No se pueden obtener las solicitudes" };
  }
};

export const agregarSolicitud = async (solicitud: { Estado: string; Descripcion: number; ID_tecnico:number}) => {
  try {
    console.log("Solicitud a agregar:", solicitud);
    const [results] = await conexion.query("INSERT INTO solicitud SET ?", solicitud);
    return results;
  } catch (err) {
    return { error: "No se puede agregar la solicitud" };
  }
};

export const modificarSolicitud = async (id: any, estado: string) => {
  console.log("Solicitud a modificar:", id, estado);
  const [results] = await conexion.query("UPDATE solicitud SET Estado = ? WHERE ID_solicitud = ?", [estado, id]);
  return results;
};

export const borrarSolicitud = async (id:any) => {
  console.log("Solicitud a eliminar:", id);
  const [results] = await conexion.query("DELETE FROM solicitud WHERE ID_solicitud = ?", [id]);
  console.log("Resultado de la eliminación:", results);
  return results;
};