import { Router, Request, Response } from "express";
import * as equipoServices from "../services/equipoServices";

const router = Router();

router.get("/computadoras", async (req: Request, res: Response) => {
  try {
    const idEdificio = req.query.idEdificio ? parseInt(req.query.idEdificio as string) : undefined;
    const idAula = req.query.idAula ? parseInt(req.query.idAula as string) : undefined;
    const computadoras = await equipoServices.obtenerComputadoras(idEdificio, idAula);
    res.json(computadoras);
  } catch (err) {
    console.error("Error al obtener las computadoras:", err);
    res.status(500).send("Error al obtener las computadoras");
  }
});

router.post("/computadoras", async (req: Request, res: Response) => {
  try {
    console.log("Datos recibidos en el backend:", req.body);
    const nuevaComputadora = await equipoServices.agregarComputadora(req.body);
    res.status(201).json(nuevaComputadora);
  } catch (err) {
    console.error("Error al agregar la computadora:", err);
    res.status(500).send("Error al agregar la computadora");
  }
});

router.get("/proyectores", async (req: Request, res: Response) => {
  try {
    const idEdificio = req.query.idEdificio ? parseInt(req.query.idEdificio as string) : undefined;
    const idAula = req.query.idAula ? parseInt(req.query.idAula as string) : undefined;
    const proyectores = await equipoServices.obtenerProyectores(idEdificio, idAula);
    res.json(proyectores);
  } catch (err) {
    console.error("Error al obtener los proyectores:", err);
    res.status(500).send("Error al obtener los proyectores");
  }
});

router.post("/proyectores", async (req: Request, res: Response) => {
  try {
    console.log("Datos recibidos para agregar proyector:", req.body); 

    const nuevoProyector = await equipoServices.agregarProyector(req.body);
    res.status(201).json(nuevoProyector);
  } catch (err) {
    console.error("Error al agregar el proyector:", err);
    res.status(500).send("Error al agregar el proyector");
  }
});

router.get("/impresoras", async (req: Request, res: Response) => {
  try {
    const idEdificio = req.query.idEdificio ? parseInt(req.query.idEdificio as string) : undefined;
    const idAula = req.query.idAula ? parseInt(req.query.idAula as string) : undefined;
    const impresoras = await equipoServices.obtenerImpresoras(idEdificio, idAula);
    res.json(impresoras);
  } catch (err) {
    console.error("Error al obtener las impresoras:", err);
    res.status(500).send("Error al obtener las impresoras");
  }
});

router.post("/impresoras", async (req: Request, res: Response) => {
  try {
    console.log("Datos recibidos para agregar impresora:", req.body);

    const nuevaImpresora = await equipoServices.agregarImpresora(req.body);
    res.status(201).json(nuevaImpresora);
  } catch (err) {
    console.error("Error al agregar la impresora:", err);
    res.status(500).send("Error al agregar la impresora");
  }
});

router.delete("/:tipo/:id", async (req: Request, res: Response) => {
  try {
    const { tipo, id } = req.params;
    const eliminado = await equipoServices.eliminarEquipo(
      tipo,
      parseInt(id)
    );
    if (eliminado) {
      res.json({ success: true });
    } else {
      res.status(404).send("Componente no encontrado");
    }
  } catch (err) {
    res.status(400).send("Error al eliminar el componente");
  }
});

router.get("/componentes/:idEquipo", async (req: any, res: any) => {
  try {
    const idEquipo = parseInt(req.params.idEquipo);
    if (isNaN(idEquipo)) {
      return res.status(400).json({ error: "ID del equipo inválido" });
    }

    const componentes = await equipoServices.obtenerComponentesPorEquipo(idEquipo);
    return res.json(componentes);
  } catch (err) {
    console.error("Error al obtener los componentes del equipo:", err);
    return res.status(500).send("Error al obtener los componentes del equipo");
  }
});

router.get("/computadoras/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const computadora = await equipoServices.obtenerComputadoraPorId(id);
    if (computadora) {
      res.json(computadora);
    } else {
      res.status(404).send("Computadora no encontrada");
    }
  } catch (err) {
    console.error("Error al obtener la computadora:", err);
    res.status(500).send("Error al obtener la computadora");
  }
});

router.put("/computadoras/:id", async (req: Request, res: Response) => {
 console.log("PUT /computadoras/:id llamado", req.params.ID_computadora, req.body)
  try {
    const id = parseInt(req.params.id);
    const datosActualizados = req.body;
    const resultado = await equipoServices.modificarComputadora(id, datosActualizados);
    if (resultado && resultado.success) {
      res.json({success:true});
    } else {
      res.status(404).send("Computadora no encontrada");
    }
  } catch (err) {
    console.error("Error al actualizar la computadora:", err);
    res.status(500).send("Error al actualizar la computadora");
  }
});


export default router;
