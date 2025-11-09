<template>
  <div class="componentes-list">
    <div v-if="componentes.length === 0" class="empty-message">
      No hay componentes disponibles
    </div>

    <div
      v-for="componente in componentes"
      :key="componente[`ID_${tipo}`]"
      class="componente-item"
      @click="$emit('verDetalle', tipo, componente[`ID_${tipo}`])"
    >
      <div class="componente-info">
        <h4>
          {{ componente.Marca || componente.marca }}
          {{ componente.Modelo || componente.modelo || componente.Nombre }}
        </h4>
        <div class="componente-details">
          <span v-if="componente.Tamaño"
            >Tamaño: {{ componente.Tamaño
            }}{{ tipo === "ram" ? "GB" : "GB" }}</span
          >
          <span v-if="componente.Velocidad"
            >Velocidad: {{ componente.Velocidad }}</span
          >
          <span v-if="componente.Potencia"
            >Potencia: {{ componente.Potencia }}</span
          >
          <span v-if="componente.Tipo">Tipo: {{ componente.Tipo }}</span>
        </div>
      </div>
      <div class="componente-status">
        <span :class="['status-badge', componente.estado || componente.Estado]">
          {{ formatEstado(componente.estado || componente.Estado) }}
        </span>
        <span v-if="componente.ID_computadora_instalado" class="instalado-en">
          Instalado en PC{{ componente.ID_computadora_instalado }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  componentes: {
    type: Array,
    required: true,
  },
  tipo: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["verDetalle"]);

const formatEstado = (estado: string) => {
  const estados: Record<string, string> = {
    operativo: "Operativo",
    "en mantenimiento": "En Mantenimiento",
    "fuera de servicio": "Fuera de Servicio",
    en_almacen: "En Almacén",
    instalado: "Instalado",
  };
  return estados[estado] || estado;
};
</script>

<style scoped>
.componentes-list {
  display: grid;
  gap: 10px;
}

.componente-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  background: white;
  border: 1px solid #eee;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.componente-item:hover {
  background-color: #f8f9fa;
}

.componente-info h4 {
  margin: 0 0 5px 0;
  font-size: 15px;
}

.componente-details {
  display: flex;
  gap: 15px;
  font-size: 13px;
  color: #666;
}

.componente-details span {
  display: flex;
  align-items: center;
}

.status-badge {
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.en_almacen {
  background-color: #d1ecf1;
  color: #0c5460;
}

.status-badge.instalado {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.operativo {
  background-color: #d4edda;
  color: #155724;
}

.status-badge.en\ mantenimiento {
  background-color: #fff3cd;
  color: #856404;
}

.status-badge.fuera\ de\ servicio {
  background-color: #f8d7da;
  color: #721c24;
}

.instalado-en {
  font-size: 12px;
  color: #666;
  margin-left: 10px;
}

.empty-message {
  text-align: center;
  padding: 20px;
  color: #666;
  font-style: italic;
}
</style>
