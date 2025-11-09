<template>
  <div class="container mt-5">
    <h2>Aulas</h2>
    
    <button class="btn btn-primary mb-3 align-right" @click="openModal()">
      Añadir Aula
    </button>
    
    <table class="table table-striped">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Edificio</th>
          <th>Descripción</th>
          <th class="text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="aula in aulas" :key="aula.ID_aula">
          <td>{{ aula.nombre }}</td>
          <td>
            {{ edificios.find(e => e.ID_edificio === aula.ID_edificio)?.nombre || 'Sin asignar' }}
          </td>
          <td>{{ aula.descripcion }}</td>
          <td class="action-buttons">
            <button class="btn btn-sm btn-warning" @click="editAula(aula)">Editar</button>
            <button class="btn btn-sm btn-danger" @click="removeAula(aula.ID_aula)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div
      v-if="isModalOpen"
      class="custom-modal-overlay"
      @click.self="closeModal"
    >
      <div class="custom-modal">
        <div class="custom-modal-header">
          <h5>
            {{ formData.ID_aula ? "Editar Aula" : "Añadir Aula" }}
          </h5>
          <button class="close-button" @click="closeModal">&times;</button>
        </div>
        <div class="custom-modal-body">
          <form @submit.prevent="handleSubmit">
            <div class="mb-3">
              <label class="form-label">Nombre</label>
              <input
                type="text"
                v-model="formData.nombre"
                class="form-control"
                placeholder="Nombre del aula"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Edificio</label>
              <select
                v-model="formData.ID_edificio"
                class="form-control"
                required
              >
                <option value="" disabled>Seleccione un edificio</option>
                <option 
                  v-for="edificio in edificios" 
                  :key="edificio.ID_edificio" 
                  :value="edificio.ID_edificio"
                >
                  {{ edificio.nombre }}
                </option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Descripción</label>
              <textarea
                v-model="formData.descripcion"
                class="form-control"
                rows="3"
                placeholder="Descripción del aula"
                required
              ></textarea>
            </div>
            <button type="submit" class="btn btn-primary">
              {{ formData.ID_aula ? "Actualizar" : "Agregar" }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getEdificios } from '@/api/edificioApi';
import { createAula, updateAula, deleteAula } from '@/api/aulaApi';

interface Aula {
  ID_aula?: number;
  nombre: string;
  ID_edificio: number;
  descripcion: string;
}

interface Edificio {
  ID_edificio: number;
  nombre: string;
}

// Recibe las aulas como prop desde el padre
const props = defineProps<{ aulas: Aula[] }>();
const emit = defineEmits(['refreshAulas']); 

const edificios = ref<Edificio[]>([]);
const isModalOpen = ref(false);
const formData = ref<Aula>({
  nombre: '',
  ID_edificio: 0,
  descripcion: ''
});

// Cargar edificios al montar
onMounted(async () => {
  await fetchEdificios();
});

const fetchEdificios = async () => {
  try {
    edificios.value = await getEdificios();
  } catch (error) {
    console.error('Error al cargar edificios:', error);
  }
};

const handleSubmit = async () => {
  try {
    const aulaData = {
      ID_aula: formData.value.ID_aula,
      nombre: formData.value.nombre,
      ID_edificio: formData.value.ID_edificio,
      descripcion: formData.value.descripcion
    };

    if (formData.value.ID_aula) {
      // Actualizar aula existente
      await updateAula(formData.value.ID_aula, aulaData);
    } else {
      // Crear nueva aula
      await createAula(aulaData);
    }

    closeModal();
    emit('refreshAulas'); 
  } catch (error) {
    console.error('Error al guardar aula:', error);
  }
};

const editAula = (aula: Aula) => {
  formData.value = { ...aula }; 
  isModalOpen.value = true; 
};

const removeAula = async (id: number | undefined) => {
  try {
    if (id && confirm('¿Estás seguro de eliminar esta aula?')) {
      await deleteAula(id);
      emit('refreshAulas');
    }
  } catch (error) {
    console.error('Error al eliminar aula:', error);
  }
};

const openModal = () => {
  formData.value = {
    nombre: '',
    ID_edificio: 0,
    descripcion: ''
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

.edificio-badge {
  background-color: #6c757d;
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