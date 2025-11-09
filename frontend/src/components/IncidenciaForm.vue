<template>
  <div class="incidencia-form-container">
    <div class="card shadow">
      <div class="card-header">
        <h4 class="mb-0">
          <i class="fas fa-ticket-alt me-2"></i>Nueva Incidencia
        </h4>
      </div>
      <div class="card-body">
        <form @submit.prevent="guardarIncidencia">
          <div class="mb-3">
            <label for="titulo" class="form-label">Título*</label>
            <input
              type="text"
              class="form-control"
              id="titulo"
              v-model="nuevaIncidencia.Titulo"
              required
              placeholder="Breve descripción del problema"
            />
            <small class="text-muted"
              >Ejemplo: No enciende el ordenador, Fallo en la red WiFi</small
            >
          </div>

          <div class="mb-3">
            <label for="descripcion" class="form-label">Descripción*</label>
            <textarea
              class="form-control"
              id="descripcion"
              v-model="nuevaIncidencia.Descripcion"
              required
              rows="3"
              placeholder="Explique detalladamente el problema, incluyendo cuándo comenzó y qué ha intentado hacer para solucionarlo"
            ></textarea>
          </div>

          <div class="section-container mb-3">
            <h5 class="section-title mb-2">
              <i class="fas fa-map-marker-alt me-1"></i>Ubicación y Equipo
            </h5>

            <div class="row g-2">
              <div class="col-md-6">
                <label for="edificio" class="form-label">Edificio*</label>
                <select
                  class="form-select"
                  id="edificio"
                  v-model="nuevaIncidencia.ID_edificio"
                  required
                >
                  <option disabled value="">Seleccione un edificio</option>
                  <option
                    v-for="edificio in edificios"
                    :key="edificio.ID_edificio || index"
                    :value="edificio.ID_edificio"
                  >
                    {{ edificio.nombre }}
                  </option>
                </select>
              </div>

              <div class="col-md-6">
                <label for="aula" class="form-label">Aula*</label>
                <select
                  class="form-select"
                  id="aula"
                  v-model="nuevaIncidencia.ID_aula"
                  required
                  :disabled="!nuevaIncidencia.ID_edificio"
                >
                  <option disabled value="">
                    {{
                      !nuevaIncidencia.ID_edificio
                        ? "Primero seleccione un edificio"
                        : "Seleccione un aula"
                    }}
                  </option>
                  <option
                    v-for="aula in aulas"
                    :key="aula.ID_aula || index"
                    :value="aula.ID_aula"
                  >
                    {{ aula.nombre }}
                  </option>
                </select>
              </div>

              <div class="col-md-6">
                <label for="equipo" class="form-label">Equipo*</label>
                <select
                  class="form-select"
                  id="equipo"
                  v-model="nuevaIncidencia.ID_equipo"
                  required
                  :disabled="!nuevaIncidencia.ID_aula"
                >
                  <option disabled value="">
                    {{
                      !nuevaIncidencia.ID_aula
                        ? "Primero seleccione un aula"
                        : "Seleccione un equipo"
                    }}
                  </option>
                  <option
                    v-for="equipo in equiposAula"
                    :key="
                      equipo.ID || equipo.ID_proyector || equipo.ID_impresora
                    "
                    :value="getEquipoID(equipo)"
                  >
                    {{ equipo.Nombre || equipo.marca + " " + equipo.modelo }}
                    (ID: {{ getEquipoID(equipo) }}, Tipo: {{ equipo.tipo }})
                  </option>
                </select>
                <small
                  v-if="nuevaIncidencia.ID_aula && equiposAula.length === 0"
                  class="text-danger"
                >
                  No hay equipos registrados en esta aula
                </small>
              </div>
            </div>
          </div>

          <div class="section-container mb-3">
            <h5 class="section-title mb-2">
              <i class="fas fa-calendar-alt me-1"></i>Fecha
            </h5>

            <div class="row">
              <div class="col-md-6">
                <label for="fechaInicio" class="form-label"
                  >Fecha de inicio*</label
                >
                <input
                  type="date"
                  class="form-control"
                  id="fechaInicio"
                  v-model="nuevaIncidencia.Fecha_inicio"
                  required
                />
              </div>
            </div>
          </div>
          <div class="section-container mb-3" v-if="usuarioId">
            <div class="alert alert-info d-flex align-items-center py-2">
              <i class="fas fa-info-circle me-2"></i>
              <div>
                <strong>Información:</strong> Esta incidencia será registrada
                bajo su cuenta de {{ esTecnico ? "técnico" : "usuario" }}.
              </div>
            </div>
          </div>

          <div class="action-buttons-container mt-3">
            <button
              type="button"
              @click="limpiarFormulario"
              class="btn btn-outline-secondary"
            >
              <i class="fas fa-undo me-1"></i> Limpiar
            </button>
            <button
              type="submit"
              class="btn btn-primary"
              :disabled="!nuevaIncidencia.ID_equipo"
            >
              <i class="fas fa-save me-1"></i> Guardar Incidencia
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import { getAuth } from "firebase/auth";
import { getEdificios } from "@/api/edificioApi";
import { getAulasPorEdificio } from "@/api/aulaApi";
import { getAulas } from "@/api/aulaApi";
import {
  getComputadorasPorAula,
  getProyectoresPorAula,
  getImpresorasPorAula,
} from "@/api/equipoApi";
import { createIncidencia } from "@/api/incidenciaApi";
import { getUsuarios } from "@/api/usuarioApi";


interface Edificio {
  ID_edificio: number;
  nombre: string;
  ID_departamento: number;
}

interface Aula {
  nombre: string;
  ID_edificio: number;
  encargado: string;
  descripcion: string;
  ID_aula?: number;
}

interface Equipo {
  ID_equipo?: number;
  tipo: string;
  Nombre: string;
  Descripcion: string;
  ID_edificio: number;
  ID_aula: number;
  marca?: string;
  modelo?: string;
  sistema_operativo?: string;
}

interface Tecnico {
  ID_tecnico: number;
  Nombre: string;
  Especialidad: string;
  Email: string;
  Calificacion: number;
  uid?: string;
}

interface NuevaIncidencia {
  Titulo: string;
  Descripcion: string;
  Fecha_inicio: string;
  Tipo: string | null;
  ID_Computadora: number | null;
  ID_Proyector: number | null;
  ID_Impresora: number | null;
  ID_usuario: number | null;
  ID_aula: number | null;
  ID_edificio: number | null;
}

const router = useRouter();
const edificios = ref<Edificio[]>([]);
const aulas = ref<Aula[]>([]);
const equiposAula = ref<EquipoGenerico[]>([]);
const auth = getAuth();
const usuarioId = ref<number | null>(null);
const esTecnico = ref<boolean>(false);

const nuevaIncidencia = reactive<NuevaIncidencia>({
  Titulo: "",
  Descripcion: "",
  Fecha_inicio: new Date().toISOString().split("T")[0],
  Tipo: null,
  ID_Computadora: null,
  ID_Proyector: null,
  ID_Impresora: null,
  ID_usuario: null,
  ID_aula: null,
  ID_edificio: null,
});

onMounted(async () => {
  try {

    const edificiosData = await getEdificios();
    edificios.value = edificiosData;
    const user = auth.currentUser;
    console.log("Usuario autenticado:", user);
    if (user) {
      try {
        const usuarios = await getUsuarios();
        const usuarioActual = usuarios.find((u: any) => u.Email === user.email);

        if (usuarioActual) {
          usuarioId.value = usuarioActual.ID_usuario;
        } else {
          const { getFirestore, collection, query, where, getDocs } =
            await import("firebase/firestore");
          const db = getFirestore();

          const tecnicosRef = collection(db, "tecnicos");
          const q = query(tecnicosRef, where("Email", "==", user.email));
          const querySnapshot = await getDocs(q);
          if (!querySnapshot.empty) {
            const tecnicoDoc = querySnapshot.docs[0].data() as Tecnico;
            usuarioId.value = tecnicoDoc.ID_tecnico;
            esTecnico.value = true; 
            console.log(
              "Usuario encontrado en la colección de técnicos:",
              tecnicoDoc
            );
          } else {
            throw new Error(
              "El usuario autenticado no está registrado en el sistema (ni como usuario ni como técnico)."
            );
          }
        }
      } catch (error) {
        console.error("Error al buscar usuario:", error);
        throw error;
      }
    } else {
      router.push("/validacion");
    }
  } catch (error) {
    console.error("Error al cargar datos iniciales:", error);
  }
});

watch(
  () => nuevaIncidencia.ID_edificio,
  async (newEdificioId: number) => {
    if (newEdificioId) {
      try {
        const aulasData = await getAulasPorEdificio(newEdificioId);
        aulas.value = aulasData;
      } catch (error) {
        console.error("Error al cargar aulas del edificio:", error);
        aulas.value = [];
      }
    } else {
      aulas.value = [];
    }
  }
);
watch(
  () => nuevaIncidencia.ID_aula,
  async (newAulaId: number) => {
    if (newAulaId) {
      try {
        const computadoras = await getComputadorasPorAula(newAulaId);
        const proyectores = await getProyectoresPorAula(newAulaId);
        const impresoras = await getImpresorasPorAula(newAulaId);

        equiposAula.value = [
          ...computadoras.map((c: any) => ({ ...c, tipo: "Computadora" })),
          ...proyectores.map((p: any) => ({ ...p, tipo: "Proyector" })),
          ...impresoras.map((i: any) => ({ ...i, tipo: "Impresora" })),
        ] as EquipoGenerico[];
      } catch (error) {
        console.error("Error al cargar equipos del aula:", error);
        equiposAula.value = [];
      }
    } else {
      equiposAula.value = [];
    }
  }
);

watch(
  () => nuevaIncidencia.ID_equipo,
  (newEquipoId: number) => {
    if (newEquipoId) {
      const equipoSeleccionado = equiposAula.value.find(
        (equipo: EquipoGenerico) => {
          return getEquipoID(equipo) === newEquipoId;
        }
      );

      if (equipoSeleccionado) {
        nuevaIncidencia.ID_Computadora = null;
        nuevaIncidencia.ID_Proyector = null;
        nuevaIncidencia.ID_Impresora = null;

        if (equipoSeleccionado.tipo === "Computadora") {
          nuevaIncidencia.ID_Computadora = newEquipoId;
          nuevaIncidencia.Tipo = "Computadora";
        } else if (equipoSeleccionado.tipo === "Proyector") {
          nuevaIncidencia.ID_Proyector = newEquipoId;
          nuevaIncidencia.Tipo = "Proyector";
        } else if (equipoSeleccionado.tipo === "Impresora") {
          nuevaIncidencia.ID_Impresora = newEquipoId;
          nuevaIncidencia.Tipo = "Impresora";
        }

        console.log("Equipo seleccionado:", equipoSeleccionado);
        console.log("Incidencia actualizada:", nuevaIncidencia);
      }
    }
  }
);

const guardarIncidencia = async () => {
  try {
    nuevaIncidencia.ID_usuario = usuarioId.value;

    if (!nuevaIncidencia.ID_usuario) {
      throw new Error("No se ha podido identificar al usuario");
    }

    if (
      !nuevaIncidencia.ID_Computadora &&
      !nuevaIncidencia.ID_Proyector &&
      !nuevaIncidencia.ID_Impresora
    ) {
      throw new Error("Debe seleccionar un equipo válido");
    }

    const incidenciaParaEnviar = {
      Titulo: nuevaIncidencia.Titulo,
      Descripcion: nuevaIncidencia.Descripcion,
      Fecha_inicio: nuevaIncidencia.Fecha_inicio,
      Tipo: nuevaIncidencia.Tipo,
      ID_Computadora: nuevaIncidencia.ID_Computadora,
      ID_Proyector: nuevaIncidencia.ID_Proyector,
      ID_Impresora: nuevaIncidencia.ID_Impresora,
      ID_usuario: nuevaIncidencia.ID_usuario,
      ID_aula: nuevaIncidencia.ID_aula,
      ID_edificio: nuevaIncidencia.ID_edificio,
    };

    console.log("Enviando incidencia:", incidenciaParaEnviar);
    const resultado = await createIncidencia(incidenciaParaEnviar);
    console.log("Resultado:", resultado);

    alert("¡Incidencia registrada con éxito!");
    router.push("/incidencias");
  } catch (error: any) {
    console.error("Error al guardar la incidencia:", error);
    let mensajeError = "Error al registrar la incidencia. ";

    if (error.message) {
      mensajeError += error.message;
    } else {
      mensajeError += "Por favor, inténtelo de nuevo.";
    }

    alert(mensajeError);
  }
};

const limpiarFormulario = () => {
  Object.assign(nuevaIncidencia, {
    Titulo: "",
    Descripcion: "",
    Fecha_inicio: new Date().toISOString().split("T")[0],
    Tipo: null,
    ID_Computadora: null,
    ID_Proyector: null,
    ID_Impresora: null,
    ID_aula: null,
  });
};

interface EquipoGenerico {
  tipo: string;
  ID?: number;
  ID_proyector?: number;
  ID_impresora?: number;
  Nombre?: string;
  marca?: string;
  modelo?: string;
}

const getEquipoID = (equipo: EquipoGenerico): number => {
  if (equipo.ID !== undefined) return equipo.ID; 
  if (equipo.ID_proyector !== undefined) return equipo.ID_proyector;
  if (equipo.ID_impresora !== undefined) return equipo.ID_impresora;
  return -1; 
};
</script>

<style scoped>
.incidencia-form-container {
  max-width: 800px;
  margin: 1.5rem auto;
}

.card {
  border: none;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
}

.card-header {
  background: #4361ee;
  color: white;
  padding: 0.8rem 1.2rem;
  position: relative;
  overflow: hidden;
}

.card-header:before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.2) 0%,
    rgba(255, 255, 255, 0) 100%
  );
}

.card-body {
  padding: 1.2rem 1.5rem;
}

.form-label {
  font-weight: 600;
  margin-bottom: 0.3rem;
  color: #505050;
  font-size: 0.9rem;
}

.form-control,
.form-select {
  padding: 0.5rem 0.8rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  background-color: #f9fafc;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.form-control:focus,
.form-select:focus {
  border-color: #4361ee;
  box-shadow: 0 0 0 0.2rem rgba(67, 97, 238, 0.15);
  background-color: white;
}

.form-control::placeholder,
.form-select::placeholder {
  color: #adb5bd;
  font-size: 0.9rem;
}

.text-muted {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.75rem;
}

.section-title {
  font-size: 1rem;
  font-weight: 600;
  color: #4361ee;
  margin-bottom: 0.5rem;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid #e9ecef;
}

.section-container {
  background-color: #f8f9fa;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.action-buttons-container {
  display: flex;
  justify-content: space-between;
  margin-top: 1.5rem;
}

.btn {
  font-weight: 500;
  padding: 0.5rem 1.2rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.btn-primary {
  background-color: #4361ee;
  border-color: #4361ee;
}

.btn-primary:hover {
  background-color: #3850d0;
  border-color: #3850d0;
  transform: translateY(-2px);
  box-shadow: 0 3px 8px rgba(67, 97, 238, 0.3);
}

.btn-primary:disabled {
  background-color: #a5b4fc;
  border-color: #a5b4fc;
}

.btn-outline-secondary {
  color: #6c757d;
  border-color: #6c757d;
}

.btn-outline-secondary:hover {
  background-color: #6c757d;
  color: white;
  transform: translateY(-2px);
}

.alert {
  border-radius: 8px;
  padding: 0.8rem;
  margin-bottom: 0;
}

.alert-info {
  background-color: rgba(13, 202, 240, 0.1);
  border-color: rgba(13, 202, 240, 0.2);
  color: #055160;
  font-size: 0.9rem;
}

.text-danger {
  animation: fadeIn 0.3s ease-in-out;
  font-size: 0.8rem;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .card-body {
    padding: 1rem;
  }

  .section-container {
    padding: 0.8rem;
  }

  .action-buttons-container {
    flex-direction: column;
    gap: 0.8rem;
  }

  .btn {
    width: 100%;
  }
}
</style>
