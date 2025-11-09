import { Router, Request, Response } from "express";
import * as inventarioServices from "../services/inventarioServices";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const inventarioCompleto =
      await inventarioServices.obtenerInventarioCompleto();
    res.json(inventarioCompleto);
  } catch (err) {
    res.status(500).send("Error al obtener el inventario completo");
  }
});

router.get("/:tipo/:id", async (req: Request, res: Response) => {
  try {
    const { tipo, id } = req.params;
    const componente = await inventarioServices.obtenerComponente(
      tipo,
      parseInt(id)
    );
    if (componente) {
      res.json(componente);
    } else {
      res.status(404).send("Componente no encontrado");
    }
  } catch (err) {
    res.status(500).send("Error al obtener el componente");
  }
});

router.get("/:tipo", async (req: Request, res: Response) => {
  try {
    const { tipo } = req.params;
    const componentes = await inventarioServices.obtenerComponentesAlmacen(tipo);
    res.json(componentes);
  } catch (err) {
    res.status(400).send("Error al obtener los componentes");
  }
});

router.post("/:tipo", async (req: Request, res: Response) => {
  try {
    const { tipo } = req.params;
    const nuevoComponente = await inventarioServices.crearComponente(
      tipo,
      req.body
    );
    res.status(201).json(nuevoComponente);
  } catch (err) {
    console.log("Error:", err);
    res.status(400).send("Error al crear el componente");
  }
});

router.put("/:tipo/:id", async (req: Request, res: Response) => {
  try {
    const { tipo, id } = req.params;
    const componenteActualizado = await inventarioServices.actualizarComponente(
      tipo,
      parseInt(id),
      req.body
    );
    if (componenteActualizado) {
      res.json(componenteActualizado);
    } else {
      res.status(404).send("Componente no encontrado");
    }
  } catch (err) {
    res.status(400).send("Error al actualizar el componente");
  }
});

router.delete("/:tipo/:id", async (req: Request, res: Response) => {
  try {
    const { tipo, id } = req.params;
    const eliminado = await inventarioServices.eliminarComponente(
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

export default router;
