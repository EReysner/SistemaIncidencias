<template>
  <div class="equipos-grid">
    <div v-for="equipo in equipos" :key="getEquipoID(equipo)" class="equipo-card">
      <div class="equipo-header">
        <h3>{{ equipo.Nombre || "N/A" }}</h3>
        <span :class="getEstadoClass(equipo.Estado)">
          {{ equipo.Estado || "N/A" }}
        </span>
      </div>
      <div class="equipo-body">
        <p><strong>ID:</strong> {{ getEquipoID(equipo) }}</p>
        <p><strong>Descripción:</strong> {{ equipo.Descripcion || "N/A" }}</p>
        <p><strong>Edificio:</strong> {{ equipo.nombreEdificio || "N/A" }}</p>
        <p><strong>Aula:</strong> {{ equipo.nombreAula || "N/A" }}</p>
        <p>
          <strong>Fecha Instalación:</strong>
          {{ formatDate(equipo.Fecha_instalacion) || "N/A" }}
        </p>
        <p>
          <strong>Último Mantenimiento:</strong>
          {{ formatDate(equipo.Fecha_ultimo_mantenimiento) || "N/A" }}
        </p>
      </div>
      <div class="equipo-footer">
        <button class="btn-ver-componentes" @click="$emit('editarComponentes', equipo)">
          Editar Componentes
        </button>
        <button class="btn-eliminar-equipo"
          @click="$emit('eliminarEquipo', { tipo: getEquipoTipo(equipo), id: getEquipoID(equipo) })">
          Eliminar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const props = defineProps({
  equipos: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["verComponentes"]);

const getEquipoID = (equipo: any) => {
  if (equipo.ID !== undefined) return equipo.ID; 
  if (equipo.ID_proyector !== undefined) return equipo.ID_proyector;
  if (equipo.ID_impresora !== undefined) return equipo.ID_impresora;
  return "N/A"; 
};
const getEquipoTipo = (equipo: any) => {
  if (equipo.ID !== undefined) return "computadora";
  if (equipo.ID_proyector !== undefined) return "proyector";
  if (equipo.ID_impresora !== undefined) return "impresora";
  return "desconocido"; 
};
const formatDate = (dateString: any) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? "N/A" : date.toLocaleDateString();
};

const getEstadoClass = (estado: any) => {
  if (!estado) return "";
  switch (estado.toLowerCase()) {
    case "operativo":
      return "estado-operativo";
    case "en mantenimiento":
      return "estado-mantenimiento";
    case "fuera de servicio":
      return "estado-fuera-servicio";
    default:
      return "";
  }
};
</script>

<style scoped>
.equipos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.equipo-card {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
  background: white;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.equipo-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.equipo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.equipo-header h3 {
  margin: 0;
  font-size: 18px;
}

.estado-operativo {
  background-color: #28a745;
  color: white;
  padding: 5px 10px;
  border-radius: 15px;
  font-weight: bold;
  font-size: 12px;
}

.estado-mantenimiento {
  background-color: #ffc107;
  color: #343a40;
  padding: 5px 10px;
  border-radius: 15px;
  font-weight: bold;
  font-size: 12px;
}

.estado-fuera-servicio {
  background-color: #dc3545;
  color: white;
  padding: 5px 10px;
  border-radius: 15px;
  font-weight: bold;
  font-size: 12px;
}

.equipo-body p {
  margin: 5px 0;
  font-size: 14px;
}

.btn-ver-componentes {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.btn-ver-componentes:hover {
  background-color: #2980b9;
}

.btn-eliminar-equipo {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
  margin-left: 10px;
}

.btn-eliminar-equipo:hover {
  background-color: #c0392b;
}
</style>