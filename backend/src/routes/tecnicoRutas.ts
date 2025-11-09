import { Router, Request, Response } from "express";
import * as tecnicoServices from "../services/tecnicoServices";
import { obtenerCalificacionTecnico } from "../services/tecnicoServices";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const tecnicos = await tecnicoServices.obtenerTecnicos();
    res.json(tecnicos);
  } catch (err) {
    res.status(500).send("Error al obtener los técnicos");
  }
});

router.get("/calificacion/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }
  try {
    const calificacion = await obtenerCalificacionTecnico(id);
    res.json({ calificacion });
  } catch (err) {
    res.status(500).json({ error: "Error al obtener la calificación del técnico" });
  }
});


router.post("/", async (req: Request, res: Response) => {
  try {
    const tecnico = req.body;
    const nuevo = await tecnicoServices.agregarTecnico(tecnico);
    res.json(nuevo);
  } catch (err) {
    res.status(400).send("Error al agregar el técnico");
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const tecnico = { ...req.body, ID_tecnico: id };
    console.log(`Actualizando técnico con ID: ${id}`, tecnico);
    const modificado = await tecnicoServices.modificarTecnico(tecnico);
    res.json(modificado);
  } catch (err) {
    console.error("Error al modificar el técnico:", err);
    res.status(400).send("Error al modificar el técnico");
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    console.log(`Eliminando técnico con ID: ${id}`);
    const eliminado = await tecnicoServices.borrarTecnico(id);
    res.json(eliminado);
  } catch (err) {
    console.error("Error al eliminar el técnico:", err);
    res.status(400).send("Error al eliminar el técnico");
  }
});

export default router;
