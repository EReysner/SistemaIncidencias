import { Router, Request, Response } from "express";
import * as aulaServices from "../services/aulaServices";
import { obtenerAulasPorEdificio } from "../services/aulaServices"; // Importar la función

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    console.log("Obteniendo aulas");
    const aulas = await aulaServices.obtenerAulas();
    res.json(aulas);
  } catch (err) {
    res.status(500).send("Error al obtener las aulas");
  }
});

router.get('/porEdificio/:idEdificio', async (req, res) => {
  try {
    const { idEdificio } = req.params;
    const aulas = await obtenerAulasPorEdificio(Number(idEdificio));
    res.json(aulas);
  } catch (err) {
    res.status(400).send('Error al obtener las aulas por edificio');
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const aula = req.body;
    const nuevo = await aulaServices.agregarAula(aula);
    res.json(nuevo);
  } catch (err) {
    res.status(400).send("Error al agregar el aula");
  }
});

router.put("/:idAula", async (req: Request, res: Response) => {
  try {
    const { idAula } = req.params; 
    const { nombre, ID_edificio, encargado, descripcion } = req.body; 

    console.log(`Modificando aula con ID: ${idAula}`);
    console.log("Datos recibidos:", { nombre, ID_edificio, encargado, descripcion });

    const modificado = await aulaServices.modificarAula(
      Number(idAula),
      nombre,
      ID_edificio,
      encargado,
      descripcion
    );

    res.json(modificado); 
  } catch (err) {
    console.error("Error al modificar el aula:", err);
    res.status(400).send("Error al modificar el aula");
  }
});

router.delete("/:idAula", async (req: Request, res: Response) => {
  try {
    const { idAula } = req.params;
    const eliminado = await aulaServices.borrarAula(Number(idAula));
    res.json(eliminado);
  } catch (err) {
    res.status(400).send("Error al eliminar el aula");
  }
});

export default router;