import express from "express";
import cors from "cors";
import departamentoRutas from "./routes/departamentoRutas";
import equipoRutas from "./routes/equipoRutas";
import reporteRutas from "./routes/reporteRutas";
import edificioRutas from "./routes/edificioRutas";
import aulaRutas from "./routes/aulaRutas";
import usuarioRutas from "./routes/usuarioRutas";
import tecnicoRutas from "./routes/tecnicoRutas";
import incidenciaRutas from "./routes/incidenciaRutas";
import inventarioRutas from "./routes/inventarioRutas";
import solicitudRutas from "./routes/solicitudRutas";
import problemaRutas from "./routes/problemaRutas";

const app = express();
app.use(express.json());
app.use(cors());

const PUERTO = 3001;

app.use("/api/departamento", departamentoRutas);
app.use("/api/equipos", equipoRutas);
app.use("/api/reportes", reporteRutas);
app.use("/api/edificios", edificioRutas);
app.use("/api/aulas", aulaRutas);
app.use("/api/usuarios", usuarioRutas);
app.use("/api/tecnicos", tecnicoRutas);
app.use("/api/incidencias", incidenciaRutas);
app.use("/api/inventario", inventarioRutas);
app.use("/api/solicitudes", solicitudRutas);
app.use("/api/problemas", problemaRutas);

app.listen(PUERTO, () => {
  console.log(`Servidor en ejecucion y escuchando en el puerto ${PUERTO}`);
});
