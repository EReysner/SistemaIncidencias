<template>
  <div class="solicitudes-container">
    <div class="header-container">
      <h2 class="section-title">
        <i class="fas fa-ticket-alt me-2"></i>Solicitudes
      </h2>
      <button
        class="btn btn-primary btn-new"
        @click="abrirModal(null)"
        v-if="tipoUsuario !== 'Administrativo'"
      >
        <i class="fas fa-plus-circle me-2"></i>Nueva solicitud
      </button>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>Estado</th>
          <th>Descripcion</th>
          <th>RFC Solicitante</th>
          <th>Solicitante</th>
          <th class="text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="solicitud in solicitudes" :key="solicitud.ID_solicitud">
          <td>{{ solicitud.Estado }}</td>
          <td>{{ solicitud.Descripcion }}</td>
          <td>{{ solicitud.RFC_Tecnico }}</td>
          <td>
            {{ obtenerNombreTecnico(solicitud.ID_tecnico) }}
          </td>
          <td class="action-buttons">
            <div class="d-flex justify-content-center">
              <button
                class="btn btn-warning dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                :disabled="esTecnico"
              >
                Estado
              </button>
              <ul class="dropdown-menu">
                <li>
                  <a
                    class="dropdown-item"
                    href="#"
                    @click.prevent="cambiarEstado(solicitud, 'Pendiente')"
                    >Pendiente</a
                  >
                </li>
                <li>
                  <a
                    class="dropdown-item"
                    href="#"
                    @click.prevent="cambiarEstado(solicitud, 'Aceptada')"
                    >Aceptada</a
                  >
                </li>
                <li>
                  <a
                    class="dropdown-item"
                    href="#"
                    @click.prevent="cambiarEstado(solicitud, 'Rechazada')"
                    >Rechazada</a
                  >
                </li>
              </ul>
              <button
                class="btn btn-danger btn-sm ms-2"
                @click="eliminarSolicitud(solicitud.ID_solicitud)"
                title="Eliminar Solicitud"
              >
                <i class="fas fa-trash"></i> Eliminar
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <div
      v-if="modalAbierto"
      class="custom-modal-overlay"
      @click.self="cerrarModal"
    >
      <div class="custom-modal">
        <div class="custom-modal-header">
          <h5>
            {{ "Crear Solicitud" }}
          </h5>
          <button class="close-button" @click="cerrarModal">&times;</button>
        </div>
        <div class="custom-modal-body">
          <form @submit.prevent="guardarSolicitud">
            <div class="mb-3">
              <label class="form-label">RFC Técnico</label>
              <input
                type="text"
                v-model="form.RFC_Tecnico"
                class="form-control"
                placeholder="RFC del técnico"
                maxlength="13"
                required
              />
              <div v-if="rfcError" class="text-danger mt-1">
                El RFC debe tener exactamente 13 caracteres.
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label">Descripcion</label>
              <input
                type="text"
                v-model="form.Descripcion"
                class="form-control"
                placeholder="Descripcion de la solicitud"
                required
              />
            </div>
            <button type="submit" class="btn btn-primary">
              {{ "Enviar" }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { getAuth } from "firebase/auth";
import { ref } from "@vue/reactivity";
import { onMounted } from "@vue/runtime-core";
import {
  getSolicitudes,
  createSolicitud,
  updateSolicitud,
  deleteSolicitud,
} from "@/api/solicitudApi";
import { getTecnicos } from "@/api/tecnicoApi";
import { es } from "date-fns/locale";

interface Solicitud {
  ID_solicitud: number;
  Estado: string | null;
  Descripcion: string;
  ID_tecnico: number;
}

const solicitudes = ref<Solicitud[]>([]);
const usuarioId = ref<number | null>(null);
const esTecnico = ref<boolean>(false);
const tipoUsuario = ref<string>("");
const tecnicos = ref<any[]>([]);
const form = ref<{ Descripcion: string; RFC_Tecnico: string; ID_tecnico?: number }>({
  Descripcion: "",
  RFC_Tecnico: "",
});
const rfcError = ref(false);
const modalAbierto = ref(false);

function filtrarSolicitudes(todasSolicitudes: Solicitud[]) {
  if (tipoUsuario.value === "Administrativo") {
    solicitudes.value = todasSolicitudes;
  } else if (usuarioId.value) {
    solicitudes.value = todasSolicitudes.filter(
      (s: Solicitud) => s.ID_tecnico === usuarioId.value
    );
  } else {
    solicitudes.value = [];
  }
}

onMounted(async () => {
  const auth = getAuth();
  const user = auth.currentUser;
  tecnicos.value = await getTecnicos();
  let todasSolicitudes = (await getSolicitudes()) as Solicitud[];

  if (user) {
    const tecnicos = await getTecnicos();
    const tecnicoActual = tecnicos.find((t: any) => t.Email === user.email);

    if (tecnicoActual) {
      usuarioId.value = tecnicoActual.ID_tecnico;
      esTecnico.value = true;
      tipoUsuario.value = "Tecnico";
    } else {
      esTecnico.value = false;
      tipoUsuario.value = "Administrativo";
    }
  }

  filtrarSolicitudes(todasSolicitudes);
  console.log(solicitudes.value);
});

function obtenerNombreTecnico(id: number) {
  const tecnico = tecnicos.value.find(t => t.ID_tecnico === id);
  return tecnico ? tecnico.Nombre : 'Desconocido';
}

const abrirModal = (solicitud: Solicitud | null) => {
  form.value.Descripcion = "";
  form.value.ID_tecnico = usuarioId.value ?? undefined;
  modalAbierto.value = true;
};

const cerrarModal = () => {
  modalAbierto.value = false;
  form.value.Descripcion = "";
};

const guardarSolicitud = async () => {
  rfcError.value = false;
  if (!form.value.RFC_Tecnico || form.value.RFC_Tecnico.length !== 13) {
    rfcError.value = true;
    return;
  }
  try {
    form.value.ID_tecnico = usuarioId.value ?? undefined;
    await createSolicitud(form.value);
    const todasSolicitudes = (await getSolicitudes()) as Solicitud[];
    filtrarSolicitudes(todasSolicitudes);
    cerrarModal();
  } catch (error) {
    console.error("Error al guardar la solicitud:", error);
  }
};

const cambiarEstado = async (solicitud: Solicitud, nuevoEstado: string) => {
  try {
    solicitud.Estado = nuevoEstado;
    await updateSolicitud(solicitud.ID_solicitud, { estado: solicitud.Estado });
    const todasSolicitudes = (await getSolicitudes()) as Solicitud[];
    filtrarSolicitudes(todasSolicitudes);
  } catch (error) {
    console.error("Error al cambiar el estado de la solicitud:", error);
  }
};

const eliminarSolicitud = async (id: number) => {
  try {
    await deleteSolicitud(id);
    const todasSolicitudes = (await getSolicitudes()) as Solicitud[];
    filtrarSolicitudes(todasSolicitudes);
  } catch (error) {
    console.error("Error al eliminar la solicitud:", error);
  }
};
</script>

<style scoped>
.solicitudes-container {
  margin: 1.5rem auto;
  max-width: 1200px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.custom-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.custom-modal {
  background: white;
  border-radius: 8px;
  width: 500px;
  max-width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  animation: fadeIn 0.3s ease-in-out;
}

.custom-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #ddd;
  position: sticky;
  top: 0;
  background: white;
  z-index: 1;
}

.close-button {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}
.custom-modal-body {
  padding: 1rem;
}
</style>
