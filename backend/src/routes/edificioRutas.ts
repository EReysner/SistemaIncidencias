import { Router } from "express";
import * as edificioServices from "../services/edificioServices";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    res.json(await edificioServices.obtenerEdificios());
  } catch {
    res.status(500).send("Error al obtener los edificios");
  }
});

router.post("/", async (req, res) => {
  try {
    const { nombre, nombreDep } = req.body;

    const result = await edificioServices.agregarEdificio(nombre, nombreDep);

    res.status(201).json(result);
  } catch (error) {
    console.error(error);
    res.status(400).send("Error al agregar edificio");
  }
});

router.put("/:id", async (req, res) => {
  try {
    res.json(await edificioServices.modificarEdificio(req.params.id, req.body.nombre, req.body.nombreDep));
  } catch {
    res.status(400).send("Error al modificar edificio");
  }
});

router.delete("/:id", async (req, res) => {
  try {
    res.json(await edificioServices.borrarEdificio(req.params.id));
  } catch {
    res.status(400).send("Error al eliminar edificio");
  }
});

export default router;
