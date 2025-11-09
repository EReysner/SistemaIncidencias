<template>
  <div class="container mt-5">
    <h2>Técnicos</h2>

    <button class="btn btn-primary mb-3 align-right" @click="openModal">
      Añadir Técnico
    </button>

    <div
      v-if="isModalOpen"
      class="custom-modal-overlay"
      @click.self="closeModal"
    >
      <div class="custom-modal">
        <div class="custom-modal-header">
          <h5>
            {{ formData.ID_tecnico ? "Editar Técnico" : "Añadir Técnico" }}
          </h5>
          <button class="close-button" @click="closeModal">&times;</button>
        </div>
        <div class="custom-modal-body">
          <form @submit.prevent="handleSubmit">
            <div class="mb-3">
              <label class="form-label">Nombre</label>
              <input
                type="text"
                v-model="formData.Nombre"
                class="form-control"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Especialidad</label>
              <select
                type="text"
                v-model="formData.Especialidad"
                class="form-control"
                required
              >
                <option value="Redes">Redes</option>
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Telefonia">Telefonia</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input
                type="email"
                v-model="formData.Email"
                class="form-control"
                required
              />
            </div>
            <button type="submit" class="btn btn-primary">
              {{ formData.ID_tecnico ? "Actualizar" : "Agregar" }}
            </button>
          </form>
        </div>
      </div>
    </div>

    <table class="table table-striped mt-5">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Especialidad</th>
          <th>Email</th>
          <th>Calificación</th>
          <th class="text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="tecnico in tecnicos" :key="tecnico.ID_tecnico">
          <td>{{ tecnico.Nombre }}</td>
          <td>
            <span :class="getEspecialidadClass(tecnico.Especialidad)">
              {{ tecnico.Especialidad }}
            </span>
          </td>
          <td>{{ tecnico.Email }}</td>
          <td>
            <div class="calificacion-container">
              <div class="progress">
                <div
                  class="progress-bar"
                  :class="getCalificacionClass(tecnico.Calificacion)"
                  :style="`width: ${tecnico.Calificacion * 10}%`"
                >
                  {{ tecnico.Calificacion }}
                </div>
              </div>
            </div>
          </td>
          <td class="action-buttons">
            <div class="d-flex justify-content-center">
              <button
                class="btn btn-warning btn-sm"
                @click="editTecnico(tecnico)"
                title="Editar técnico"
              >
                <i class="fas fa-edit"></i> Editar
              </button>
              <button
                class="btn btn-danger btn-sm ms-2"
                @click="removeTecnico(tecnico.ID_tecnico)"
                title="Eliminar técnico"
              >
                <i class="fas fa-trash"></i> Eliminar
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import {
  getTecnicos,
  createTecnico,
  updateTecnico,
  deleteTecnico,
  getCalificacionTecnico,
} from "@/api/tecnicoApi";
import {
  addTecnicoToFirebase,
  updateTecnicoInFirebase,
  deleteTecnicoFromFirebase,
} from "@/firebase/firebaseApi";

interface Tecnico {
  ID_tecnico?: number;
  Nombre: string;
  Especialidad: string;
  Email: string;
  Calificacion: number;
}

const tecnicos = ref<Tecnico[]>([]);
const formData = ref<Tecnico>({
  Nombre: "",
  Especialidad: "",
  Email: "",
  Calificacion: 0,
});
const isModalOpen = ref(false);

onMounted(async () => {
  await fetchTecnicos();
});

const fetchTecnicos = async () => {
  const lista = await getTecnicos();
  for (const tecnico of lista) {
    tecnico.Calificacion = await getCalificacionTecnico(tecnico.ID_tecnico!);
  }
  tecnicos.value = lista;
};

const getEspecialidadClass = (especialidad: string) => {
  switch (especialidad.toLowerCase()) {
    case "redes":
      return "especialidad-redes";
    case "hardware":
      return "especialidad-hardware";
    case "software":
      return "especialidad-software";
    case "telefonia":
      return "especialidad-telefonia";
    default:
      return "";
  }
};

const getCalificacionClass = (calificacion: number) => {
  if (calificacion >= 8) {
    return "bg-success";
  } else if (calificacion >= 6) {
    return "bg-warning";
  } else {
    return "bg-danger";
  }
};

const handleSubmit = async () => {
  try {
    if (formData.value.ID_tecnico) {
      await updateTecnico(formData.value.ID_tecnico, formData.value);
      await updateTecnicoInFirebase(formData.value);
    } else {
      const response = await createTecnico(formData.value);
      console.log("Respuesta del servidor al crear técnico:", response);
      
      if (response && (response.ID_tecnico || response.id || response.insertId)) {
        const tecnicoId = response.ID_tecnico || response.id || response.insertId;
        console.log("ID de técnico creado:", tecnicoId);
        
        formData.value.ID_tecnico = tecnicoId;
        
        await addTecnicoToFirebase({
          ...formData.value,
          ID_tecnico: tecnicoId
        });
      } else {
        console.error("No se pudo obtener el ID del técnico creado:", response);
      }
    }
    await fetchTecnicos();
    closeModal();
  } catch (error) {
    console.error("Error al guardar técnico:", error);
  }
};

const editTecnico = (tecnico: Tecnico) => {
  formData.value = { ...tecnico };

  isModalOpen.value = true;
};

const removeTecnico = async (id: number) => {
  try {
    if (confirm("¿Estás seguro de eliminar este técnico?")) {
      await deleteTecnico(id);
      await deleteTecnicoFromFirebase(id);
      await fetchTecnicos();
    }
  } catch (error) {
    console.error("Error al eliminar técnico:", error);
  }
};

const openModal = () => {
  formData.value = {
    Nombre: "",
    Especialidad: "",
    Email: "",
    Calificacion: 0,
  };
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};
</script>

<style scoped>
.container {
  margin-top: 20px;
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

.custom-modal-body {
  padding: 1rem;
}

.close-button {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

.align-right {
  float: right;
}

.action-buttons {
  white-space: nowrap;
  min-width: 170px;
}

/* Estilos para los badges de especialidad */
.especialidad-redes,
.especialidad-hardware,
.especialidad-software,
.especialidad-telefonia {
  padding: 5px 10px;
  border-radius: 15px;
  font-weight: bold;
  display: inline-block;
}

.especialidad-redes {
  background-color: #007bff;
  color: white;
}

.especialidad-hardware {
  background-color: #6f42c1;
  color: white;
}

.especialidad-software {
  background-color: #20c997;
  color: white;
}

.especialidad-telefonia {
  background-color: #fd7e14;
  color: white;
}

/* Estilos para calificación */
.calificacion-container {
  width: 100%;
}

.progress {
  height: 25px;
  border-radius: 15px;
}

.progress-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  height: 100%;
  transition: width 0.5s ease;
  border-radius: 15px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
