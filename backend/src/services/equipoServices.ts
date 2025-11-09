import { conexion } from "../config/database";
import { ResultSetHeader } from "mysql2";

export const obtenerComputadoras = async (idEdificio?: number, idAula?: number) => {
  try {
    let query = `
      SELECT 
        c.ID_computadora AS ID,
        c.Nombre,
        c.Descripcion,
        c.ID_edificio,
        c.ID_aula,
        c.Estado,
        c.Fecha_instalacion,
        c.Fecha_ultimo_mantenimiento,
        e.Nombre as nombreEdificio,
        a.nombre as nombreAula
      FROM Computadora c
      LEFT JOIN Edificio e ON c.ID_edificio = e.ID_edificio
      LEFT JOIN Aula a ON c.ID_aula = a.ID_aula
    `;
    
    let params = [];
    
    if (idEdificio || idAula) {
      query += " WHERE ";
      
      if (idEdificio) {
        query += "c.ID_edificio = ?";
        params.push(idEdificio);
        
        if (idAula) {
          query += " AND ";
        }
      }
      
      if (idAula) {
        query += "c.ID_aula = ?";
        params.push(idAula);
      }
    }
    
    const [results] = params.length > 0
      ? await conexion.query(query, params)
      : await conexion.query(query);
    return results;
  } catch (err) {
    console.error("Error al obtener computadoras:", err);
    return { error: "No se pueden obtener las computadoras" };
  }
};

export const obtenerComputadoraPorId = async (id: number) => {
  try {
    const [results]: [any[], any] = await conexion.query("SELECT * FROM Computadora WHERE ID_computadora = ?", [id]);
    return results[0];
  } catch (err) {
    return { error: `No se puede obtener la computadora con ID ${id}` };
  }
};




export const agregarComputadora = async (computadora: any) => {
  try {
    console.log("Datos recibidos para agregar computadora en service:", computadora); // Depuración

    const computadoraFormateada = {
      ID_almacenamiento: computadora.Almacenamiento,
      ID_cpu: computadora.CPU,
      ID_gpu: computadora.GPU,
      ID_ram: computadora.RAM,
      ID_fuente_poder: computadora.FuentePoder,
      ID_placa_madre: computadora.PlacaMadre,
      Nombre: computadora.Nombre,
      Descripcion: computadora.Descripcion,
      ID_edificio: computadora.Edificio,
      ID_aula: computadora.Aula,
      Estado: computadora.Estado,
      Fecha_instalacion: computadora.Fecha_instalacion,
      Fecha_ultimo_mantenimiento: computadora.Fecha_ultimo_mantenimiento,
      SistemaOperativo: computadora.SistemaOperativo,
    };

    const [result] = await conexion.query<ResultSetHeader>(
      "INSERT INTO Computadora SET ?",
      computadoraFormateada
    );

    console.log("Resultado de la inserción:", result);
    return { id: result.insertId, ...computadoraFormateada };
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Error al agregar la computadora:", err.message);
      return { error: "No se puede agregar la computadora", details: err.message };
    }
    console.error("Error desconocido al agregar la computadora:", err);
    return { error: "No se puede agregar la computadora", details: "Error desconocido" };
  }
};

export const modificarComputadora = async (id: number, computadora: any) => {
  console.log("Datos recibidos para modificar computadora en service:", computadora); // Depuración
  try {
    const [result]: any = await conexion.query("UPDATE Computadora SET ? WHERE ID_computadora = ?", [computadora, id]);
    if (result.affectedRows > 0) {
      return { success: true };
    } else {
      return null;
    }
  } catch (err) {
    return { error: `No se puede modificar la computadora con ID ${id}` };
  }
};

export const obtenerProyectores = async (idEdificio?: number, idAula?: number) => {
  try {
    let query = `
      SELECT 
        p.*,
        e.Nombre as nombreEdificio,
        a.nombre as nombreAula
      FROM Proyector p
      LEFT JOIN Edificio e ON p.ID_edificio = e.ID_edificio
      LEFT JOIN Aula a ON p.ID_aula = a.ID_aula
    `;
    
    let params = [];
    
    if (idEdificio || idAula) {
      query += " WHERE ";
      
      if (idEdificio) {
        query += "p.ID_edificio = ?";
        params.push(idEdificio);
        
        if (idAula) {
          query += " AND ";
        }
      }
      
      if (idAula) {
        query += "p.ID_aula = ?";
        params.push(idAula);
      }
    }
    
    const [results] = params.length > 0
      ? await conexion.query(query, params)
      : await conexion.query(query);
    return results;
  } catch (err) {
    console.error("Error al obtener proyectores:", err);
    return { error: "No se pueden obtener los proyectores" };
  }
};

export const obtenerProyectorPorId = async (id: number) => {
  try {
    const [results]: [any[], any] = await conexion.query("SELECT * FROM Proyector WHERE ID_proyector = ?", [id]);
    return results[0];
  } catch (err) {
    return { error: `No se puede obtener el proyector con ID ${id}` };
  }
};

export const agregarProyector = async (proyector: any) => {
  try {
    console.log("Datos recibidos para agregar proyector en service:", proyector); // Depuración

    const proyectorFormateado = {
      Nombre: proyector.Nombre,
      Descripcion: proyector.Descripcion,
      ID_edificio: proyector.Edificio,
      ID_aula: proyector.Aula,
      Estado: proyector.Estado,
      Fecha_instalacion: proyector.Fecha_instalacion,
      Fecha_ultimo_mantenimiento: proyector.Fecha_ultimo_mantenimiento,
      Vida_util_lente: proyector.Vida_util_lente,
      Tipo_puerto: proyector.Tipo_puerto,
      Lumens: proyector.Lumens,
      Marca: proyector.Marca,
      Modelo: proyector.Modelo,
    };

    const [result] = await conexion.query<ResultSetHeader>(
      "INSERT INTO Proyector SET ?",
      proyectorFormateado
    );

    console.log("Resultado de la inserción:", result);
    return { id: result.insertId, ...proyectorFormateado };
  } catch (err) {
    if (err instanceof Error) {
      console.error("Error al agregar el proyector:", err.message);
      return { error: "No se puede agregar el proyector", details: err.message };
    }
    console.error("Error desconocido al agregar el proyector:", err);
    return { error: "No se puede agregar el proyector", details: "Error desconocido" };
  }
};

export const modificarProyector = async (id: number, proyector: any) => {
  try {
    const [results] = await conexion.query("UPDATE Proyector SET ? WHERE ID_proyector = ?", [proyector, id]);
    return results;
  } catch (err) {
    return { error: `No se puede modificar el proyector con ID ${id}` };
  }
};

export const obtenerImpresoras = async (idEdificio?: number, idAula?: number) => {
  try {
    let query = `
      SELECT 
        i.*,
        e.Nombre as nombreEdificio,
        a.nombre as nombreAula
      FROM Impresora i
      LEFT JOIN Edificio e ON i.ID_edificio = e.ID_edificio
      LEFT JOIN Aula a ON i.ID_aula = a.ID_aula
    `;
    
    let params = [];
    
    if (idEdificio || idAula) {
      query += " WHERE ";
      
      if (idEdificio) {
        query += "i.ID_edificio = ?";
        params.push(idEdificio);
        
        if (idAula) {
          query += " AND ";
        }
      }
      
      if (idAula) {
        query += "i.ID_aula = ?";
        params.push(idAula);
      }
    }
    
    const [results] = params.length > 0
      ? await conexion.query(query, params)
      : await conexion.query(query);
    return results;
  } catch (err) {
    console.error("Error al obtener impresoras:", err);
    return { error: "No se pueden obtener las impresoras" };
  }
};

export const obtenerImpresoraPorId = async (id: number) => {
  try {
    const [results]: [any[], any] = await conexion.query("SELECT * FROM Impresora WHERE ID_impresora = ?", [id]);
    return results[0];
  } catch (err) {
    return { error: `No se puede obtener la impresora con ID ${id}` };
  }
};

export const agregarImpresora = async (impresora: any) => {
  try {
    console.log("Datos recibidos para agregar impresora en service:", impresora); // Depuración

    const impresoraFormateada = {
      Nombre: impresora.Nombre,
      Descripcion: impresora.Descripcion,
      ID_edificio: impresora.Edificio,
      ID_aula: impresora.Aula,
      Estado: impresora.Estado,
      Fecha_instalacion: impresora.Fecha_instalacion,
      Fecha_ultimo_mantenimiento: impresora.Fecha_ultimo_mantenimiento,
      Marca: impresora.Marca,
      Modelo: impresora.Modelo,
    };

    const [result] = await conexion.query<ResultSetHeader>(
      "INSERT INTO Impresora SET ?",
      impresoraFormateada
    );

    console.log("Resultado de la inserción:", result);
    return { id: result.insertId, ...impresoraFormateada };
  } catch (err) {
    if (err instanceof Error) {
      console.error("Error al agregar la impresora:", err.message);
      return { error: "No se puede agregar la impresora", details: err.message };
    }
    console.error("Error desconocido al agregar la impresora:", err);
    return { error: "No se puede agregar la impresora", details: "Error desconocido" };
  }
};

export const modificarImpresora = async (id: number, impresora: any) => {
  try {
    const [results] = await conexion.query("UPDATE Impresora SET ? WHERE ID_impresora = ?", [impresora, id]);
    return results;
  } catch (err) {
    return { error: `No se puede modificar la impresora con ID ${id}` };
  }
};

export const obtenerComponentesPorEquipo = async (idEquipo: number) => {
  try {
    const query = `
      SELECT 
        c.ID_componente AS id,
        c.Tipo AS tipo,
        c.Detalle AS detalle
      FROM Componente c
      WHERE c.ID_equipo = ?
    `;
    const [results] = await conexion.query(query, [idEquipo]);
    return results;
  } catch (err) {
    console.error("Error al obtener los componentes del equipo:", err);
    throw err;
  }
};

export const eliminarEquipo  = async (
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