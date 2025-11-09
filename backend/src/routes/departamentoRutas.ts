import { Router, Request, Response } from "express";
import * as departamentoServices from "../services/departamentoServices";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const departamentos = await departamentoServices.obtenerDepartamentos();
    res.json(departamentos);
  } catch (err) {
    res.status(500).send("Error al obtener los departamentos");
  }
});



router.post("/", async (req: Request, res: Response) => {
  try {
    const departamento = await departamentoServices.agregarDepartamento(req.body);
    res.json(departamento);
  } catch (err) {
    res.status(500).send("Error al agregar el departamento");
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const departamento = await departamentoServices.modificarDepartamento(req.body);
    res.json(departamento);
  } catch (err) {
    res.status(500).send("Error al modificar el departamento");
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const departamento = await departamentoServices.borrarDepartamento(parseInt(req.params.id));
    res.json(departamento);
  } catch (err) {
    res.status(500).send("Error al borrar el departamento");
  }
});

export default router;