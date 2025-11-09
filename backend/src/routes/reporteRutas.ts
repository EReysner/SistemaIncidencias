import { Router, Request, Response } from "express";
import * as reporteServices from "../services/reporteServices";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const reportes = await reporteServices.obtenerReportes();
    res.json(reportes);
  } catch (err) {
    res.status(500).send("Error al obtener los reportes");
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const reporte = req.body;
    const nuevo = await reporteServices.agregarReporte(reporte);
    res.json(nuevo);
  } catch (err) {
    res.status(400).send("Error al agregar el reporte");
  }
});

router.put("/", async (req: Request, res: Response) => {
  try {
    const reporte = req.body;
    const modificado = await reporteServices.modificarReporte(reporte);
    res.json(modificado);
  } catch (err) {
    res.status(400).send("Error al modificar el reporte");
  }
});

router.delete("/", async (req: Request, res: Response) => {
  try {
    const { idReporte } = req.body;
    const eliminado = await reporteServices.borrarReporte(idReporte);
    res.json(eliminado);
  } catch (err) {
    res.status(400).send("Error al eliminar el reporte");
  }
});

export default router;