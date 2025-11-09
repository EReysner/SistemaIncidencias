import { Router, Request, Response } from "express";
import * as usuarioServices from "../services/usuarioServices";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const usuarios = await usuarioServices.obtenerUsuarios();
    res.json(usuarios);
  } catch (err) {
    res.status(500).send("Error al obtener los usuarios");
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const usuario = req.body;
    const nuevo = await usuarioServices.agregarUsuario(usuario);
    res.json(nuevo);
  } catch (err) {
    res.status(400).send("Error al agregar el usuario");
  }
});

router.put("/", async (req: Request, res: Response) => {
  try {
    const usuario = req.body;
    const modificado = await usuarioServices.modificarUsuario(usuario);
    res.json(modificado);
  } catch (err) {
    res.status(400).send("Error al modificar el usuario");
  }
});

router.delete("/", async (req: Request, res: Response) => {
  try {
    const { idUsuario } = req.body;
    const eliminado = await usuarioServices.borrarUsuario(idUsuario);
    res.json(eliminado);
  } catch (err) {
    res.status(400).send("Error al eliminar el usuario");
  }
});

export default router;