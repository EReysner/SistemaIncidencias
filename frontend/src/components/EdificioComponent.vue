<template>
  <div class="container mt-5">
    <h2>Edificios</h2>
    
    <button class="btn btn-primary mb-3 align-right" @click="abrirModal(null)">
      Añadir Edificio
    </button>
    
    <table class="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Departamento</th>
          <th class="text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="edificio in edificios" :key="edificio.ID_Edificio">
          <td>{{ edificio.ID_edificio }}</td>
          <td>
            <span class="departamento-badge">
              {{ edificio.nombre }}
            </span>
          </td>
          <td>{{ departamentos.find(dep => dep.ID_departamento === edificio.ID_departamento)?.nombreDep || 'Sin asignar' }}</td>
          <td class="action-buttons">
            <div class="d-flex justify-content-center">
              <button
                class="btn btn-warning btn-sm"
                @click="abrirModal(edificio)"
                title="Editar edificio"
              >
                <i class="fas fa-edit"></i> Editar
              </button>
              <button
                class="btn btn-danger btn-sm ms-2"
                @click="eliminarEdificio(edificio.ID_Edificio)"
                title="Eliminar edificio"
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
            {{ edificioSeleccionado ? 'Editar Edificio' : 'Añadir Edificio' }}
          </h5>
          <button class="close-button" @click="cerrarModal">&times;</button>
        </div>
        <div class="custom-modal-body">
          <form @submit.prevent="guardarEdificio">
            <div class="mb-3">
              <label class="form-label">Nombre del Edificio</label>
              <input
                type="text"
                v-model="form.nombre"
                class="form-control"
                placeholder="Nombre del Edificio"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Departamento</label>
              <select
                v-model="form.nombreDep"
                class="form-control"
                required
              >
                <option value="" disabled>Seleccione un departamento</option>
                <option 
                  v-for="dep in departamentos" 
                  :key="dep.ID_departamento" 
                  :value="dep.ID_departamento"
                >
                  {{ dep.nombreDep }}
                </option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">
              {{ edificioSeleccionado ? 'Actualizar' : 'Agregar' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getEdificios, createEdificio, updateEdificio, deleteEdificio } from '@/api/edificioApi';
import { fetchDepartamentos } from '@/api/departamentoApi';

interface Edificio {
  ID_edificio: number;
  nombre: string;
  ID_departamento: number;
}

interface Departamento {
  ID_departamento: number;
  nombreDep: string;
}

const edificios = ref<Edificio[]>([]);
const departamentos = ref<Departamento[]>([]);
const modalAbierto = ref(false);
const edificioSeleccionado = ref<Edificio | null>(null);
const form = ref({ nombre: '', nombreDep: '' });

const cargarEdificios = async () => {
  try {
    edificios.value = await getEdificios();
    console.log("Edificios cargados:", edificios.value);
  } catch (error) {
    console.error("Error al cargar los edificios:", error);
  }
};

const cargarDepartamentos = async () => {
  try {
    const response = await fetchDepartamentos();
    console.log("Respuesta cruda de fetchDepartamentos:", response);
    departamentos.value = response.data ? response.data : response;
    console.log("Departamentos asignados:", JSON.stringify(departamentos.value, null, 2));
  } catch (error) {
    console.error("Error al cargar los departamentos:", error);
  }
};

const abrirModal = async (edificio: Edificio | null) => {
  await cargarDepartamentos();
  edificioSeleccionado.value = edificio;
  if (edificio) {
    form.value.nombre = edificio.nombre;
    form.value.nombreDep = edificio.ID_departamento; 
  } else {
    form.value.nombre = '';
    form.value.nombreDep = '';
  }
  modalAbierto.value = true;
};

const cerrarModal = () => {
  modalAbierto.value = false;
  edificioSeleccionado.value = null;
  form.value.nombre = '';
  form.value.nombreDep = '';
};

const guardarEdificio = async () => {
  try {
    let response: Edificio;
    if (edificioSeleccionado.value) {
      response = await updateEdificio(edificioSeleccionado.value.ID_Edificio, {
        nombre: form.value.nombre, 
        nombreDep: form.value.nombreDep 
      });

      const index = edificios.value.findIndex((edificio: Edificio) => edificio.ID_Edificio === edificioSeleccionado.value!.ID_Edificio);
      if (index !== -1) {
        edificios.value[index] = response; 
      }
    } else {
      response = await createEdificio({ 
        nombre: form.value.nombre, 
        nombreDep: form.value.nombreDep 
      });
      const nuevoEdificio: Edificio = response;
      edificios.value.push(nuevoEdificio);
    }

    cerrarModal();
    await cargarEdificios(); 
  } catch (error) {
    console.error("Error al guardar el edificio:", error);
  }
};

const eliminarEdificio = async (id: number) => {
  try {
    if (confirm("¿Estás seguro de eliminar este edificio?")) {
      await deleteEdificio(id);
      await cargarEdificios();
    }
  } catch (error) {
    console.error("Error al eliminar el edificio:", error);
  }
};

onMounted(async () => {
  await cargarEdificios();
  await cargarDepartamentos(); 
});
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

.departamento-badge {
  background-color: #17a2b8;
  color: white;
  padding: 5px 10px;
  border-radius: 15px;
  font-weight: bold;
  display: inline-block;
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