import { Router } from "express";
import { crearProblema ,obtenerProblemas,eliminarProblema,actualizarProblema} from "../services/problemaService"; // Asegúrate del nombre correcto
const router = Router();

router.post("/", async (req, res) => {
  try {
    console.log("Datos recibidos en backend:", req.body); 
    const resultado = await crearProblema(req.body);
    res.json(resultado);
  } catch (error) {
    res.status(500).json({ error: "No se pudo crear el problema" });
  }
});

router.get("/", async (_req, res) => {
  try {
    const problemas = await obtenerProblemas();
    res.json(problemas);
  } catch (error) {
    res.status(500).json({ error: "No se pudieron obtener los problemas" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await eliminarProblema(Number(id));
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: "No se pudo eliminar el problema" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await actualizarProblema(Number(id), req.body);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: "No se pudo actualizar el problema" });
  }
});

export default router;