import { Router, Request, Response } from "express";
import * as solicitudServices from "../services/solicitudServices";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    console.log("Obteniendo solicitudes");
    const solicitudes = await solicitudServices.obtenerSolicitudes();
    res.json(solicitudes);
  } catch (err) {
    res.status(500).send("Error al obtener las solicitudes");
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    console.log("Agregando nueva solicitud");
    console.log("Datos recibidos:", req.body);
    const solicitud = req.body;
    const nuevo = await solicitudServices.agregarSolicitud(solicitud);
    res.json(nuevo);
  } catch (err) {
    res.status(400).send("Error al agregar la solicitud");
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params; 
    const { estado} = req.body; 

    console.log(`Modificando solicitud con ID: ${id}`);
    console.log("Datos recibidos:", { estado});

    const modificado = await solicitudServices.modificarSolicitud(
      Number(id),
      estado
    );

    res.json(modificado); 
  } catch (err) {
    console.error("Error al modificar la solicitud:", err);
    res.status(400).send("Error al modificar la solicitud");
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    console.log("Eliminando solicitud");
    console.log("ID recibido:", req.params.id);
    const { id } = req.params;
    await solicitudServices.borrarSolicitud(Number(id));
    res.json({ success: true, message: "Solicitud eliminada correctamente" }); 
  } catch (err) {
    res.status(400).send("Error al eliminar la solicitud");
  }
});

export default router;