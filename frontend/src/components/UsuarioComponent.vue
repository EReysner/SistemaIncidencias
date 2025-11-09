<template>
  <div class="container mt-5">
    <h2>Usuarios</h2>
    
    <button class="btn btn-primary mb-3 align-right" @click="openModal">
      Añadir Usuario
    </button>
    
    <table class="table table-striped">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th>Tipo de Usuario</th>
          <th class="text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="usuario in usuarios" :key="usuario.ID_usuario">
          <td>{{ usuario.Nombre }}</td>
          <td>{{ usuario.Email }}</td>
          <td>
            <span :class="getTipoUsuarioClass(usuario.TipoUsuario)">
              {{ usuario.TipoUsuario }}
            </span>
          </td>
          <td class="action-buttons">
            <div class="d-flex justify-content-center">
              <button
                class="btn btn-warning btn-sm"
                @click="editUsuario(usuario)"
                title="Editar usuario"
              >
                <i class="fas fa-edit"></i> Editar
              </button>
              <button
                class="btn btn-danger btn-sm ms-2"
                @click="removeUsuario(usuario.ID_usuario)"
                title="Eliminar usuario"
              >
                <i class="fas fa-trash"></i> Eliminar
              </button>
            </div>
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
            {{ formData.ID_usuario ? "Editar Usuario" : "Añadir Usuario" }}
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
                placeholder="Nombre completo"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input
                type="email"
                v-model="formData.Email"
                class="form-control"
                placeholder="correo@ejemplo.com"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Tipo de Usuario</label>
              <select
                v-model="formData.TipoUsuario"
                class="form-control"
                required
              >
                <option value="Estudiante">Estudiante</option>
                <option value="Profesor">Profesor</option>
                <option value="Secretaria">Secretaria</option>
                <option value="Administrativo">Administrativo</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary">
              {{ formData.ID_usuario ? "Actualizar" : "Guardar" }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario } from "@/api/usuarioApi";
import { addUsuarioToFirebase } from "@/firebase/firebaseApi";

interface Usuario {
  ID_usuario?: number;
  Nombre: string;
  Email: string;
  TipoUsuario: "Estudiante" | "Profesor" | "Secretaria" | "Administrativo";
}

const usuarios = ref<Usuario[]>([]);
const isModalOpen = ref(false);
const formData = ref<Usuario>({
  Nombre: "",
  Email: "",
  TipoUsuario: "Estudiante",
});

onMounted(async () => {
  await fetchUsuarios();
});

const fetchUsuarios = async () => {
  try {
    usuarios.value = await getUsuarios();
  } catch (error) {
    console.error("Error al cargar usuarios:", error);
  }
};

const getTipoUsuarioClass = (tipo: string) => {
  switch (tipo) {
    case 'Estudiante':
      return 'tipo-estudiante';
    case 'Profesor':
      return 'tipo-profesor';
    case 'Secretaria':
      return 'tipo-secretaria';
    case 'Administrativo':
      return 'tipo-administrativo';
    default:
      return '';
  }
};

const handleSubmit = async () => {
  try {
    if (formData.value.ID_usuario) {
      await updateUsuario(formData.value.ID_usuario, formData.value);
    } else {
      await addUsuarioToFirebase(formData.value);
      const newUser = await createUsuario(formData.value);
      usuarios.value.push(newUser);
    }
    await fetchUsuarios(); 
    closeModal();
  } catch (error) {
    console.error("Error al guardar usuario:", error);
  }
};

const editUsuario = (usuario: Usuario) => {
  formData.value = { ...usuario };
  
  isModalOpen.value = true;
};

const removeUsuario = async (id: number) => {
  try {
    if (confirm("¿Estás seguro de eliminar este usuario?")) {
      const usuario = usuarios.value.find(u => u.ID_usuario === id);
      if (usuario) {
        console.warn("deleteUsuarioFromFirebase is not implemented. Skipping Firebase deletion.");
      }
      await deleteUsuario(id);
      await fetchUsuarios(); 
    }
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
  }
};

const openModal = () => {
  formData.value = {
    Nombre: "",
    Email: "",
    TipoUsuario: "Estudiante",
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

/* Estilos para los tipos de usuario */
.tipo-estudiante,
.tipo-profesor,
.tipo-secretaria,
.tipo-administrativo {
  padding: 5px 10px;
  border-radius: 15px;
  font-weight: bold;
  display: inline-block;
}

.tipo-estudiante {
  background-color: #007bff;
  color: white;
}

.tipo-profesor {
  background-color: #28a745;
  color: white;
}

.tipo-secretaria {
  background-color: #6f42c1;
  color: white;
}

.tipo-administrativo {
  background-color: #fd7e14;
  color: white;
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