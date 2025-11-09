<template>
  <div class="modal-overlay" @click.self="cerrar">
    <div class="modal-content">
      <button class="close-button" @click="cerrar">×</button>

      <div v-if="loading" class="loading-message">Cargando detalles...</div>

      <div v-else-if="error" class="error-message">
        {{ error }}
      </div>

      <div v-else>
        <h2 class="modal-title">Detalles de {{ tipo }}</h2>

        <div v-if="tipo === 'computadora'" class="detalle-computadora">
          <div class="detalle-header">
            <h3>{{ datos.Nombre }}</h3>
            <span :class="['estado-badge', datos.Estado]">
              {{ formatEstado(datos.Estado) }}
            </span>
          </div>

          <div class="detalle-grid">
            <div class="detalle-group">
              <h4>Información General</h4>
              <p>
                <strong>Sistema Operativo:</strong> {{ datos.SistemaOperativo }}
              </p>
              <p><strong>Ubicación:</strong> {{ datos.ubicacion }}</p>
              <p>
                <strong>Fecha Instalación:</strong>
                {{ formatFecha(datos.Fecha_instalacion) }}
              </p>
              <p>
                <strong>Último Mantenimiento:</strong>
                {{ formatFecha(datos.Fecha_ultimo_mantenimiento) }}
              </p>
            </div>

            <div class="detalle-group">
              <h4>Componentes</h4>
              <div class="componentes-list">
                <div
                  v-for="(componente, key) in datos.componentes"
                  :key="key"
                  class="componente-item"
                >
                  <strong>{{ key }}:</strong>
                  <span
                    >{{ componente.Marca || componente.marca }}
                    {{ componente.Modelo || componente.modelo }}</span
                  >
                  <span v-if="componente.Tamaño"
                    >({{ componente.Tamaño }}GB)</span
                  >
                  <span v-if="componente.Velocidad"
                    >({{ componente.Velocidad }})</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="detalle-componente">
          <div class="detalle-header">
            <h3>
              {{ datos.Marca || datos.marca }}
              {{ datos.Modelo || datos.modelo }}
            </h3>
            <span :class="['estado-badge', datos.estado || datos.Estado]">
              {{ formatEstado(datos.estado || datos.Estado) }}
            </span>
          </div>

          <div class="detalle-grid">
            <div v-for="(value, key) in datos" :key="key" class="detalle-item">
              <template
                v-if="
                  ![
                    'ID_computadora_instalado',
                    'ID_almacenamiento',
                    'ID_cpu',
                    'ID_gpu',
                    'ID_ram',
                    'ID_fuente_poder',
                    'ID_placa_madre',
                    'Marca',
                    'Modelo',
                    'marca',
                    'modelo',
                    'estado',
                    'Estado',
                  ].includes(key)
                "
              >
                <strong>{{ formatKey(key) }}:</strong>
                {{ formatValue(key, value) }}
              </template>
            </div>
          </div>

          <div v-if="datos.ID_computadora_instalado" class="instalado-en">
            <strong>Instalado en:</strong>
            <router-link
              :to="`/computadoras/${datos.ID_computadora_instalado}`"
            >
              Computadora {{ datos.ID_computadora_instalado }}
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import {
  fetchDetalleComputadora,
  fetchDetalleComponente,
} from "@/api/inventarioApi";

const props = defineProps({
  tipo: {
    type: String,
    required: true,
  },
  id: {
    type: Number,
    required: true,
  },
});

const emit = defineEmits(["cerrar"]);

const datos = ref<any>({});
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    loading.value = true;

    if (props.tipo === "computadora") {
      const response = await fetchDetalleComputadora(props.id);
      datos.value = response;
    } else {
      const response = await fetchDetalleComponente(props.tipo, props.id);
      datos.value = response;
    }
  } catch (err) {
    error.value = "Error al cargar los detalles";
    console.error(err);
  } finally {
    loading.value = false;
  }
});

const cerrar = () => {
  emit("cerrar");
};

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

const formatFecha = (fecha: string) => {
  return new Date(fecha).toLocaleDateString();
};

const formatKey = (key: string) => {
  const keys: Record<string, string> = {
    Tamaño: "Tamaño (GB)",
    Velocidad: "Velocidad",
    Potencia: "Potencia (W)",
    Tipo: "Tipo",
    Lumens: "Lúmenes",
    Vida_util_lente: "Vida útil lente (horas)",
  };
  return keys[key] || key.replace("_", " ");
};

const formatValue = (key: string, value: any) => {
  if (key === "Fecha_instalacion" || key === "Fecha_ultimo_mantenimiento") {
    return formatFecha(value);
  }
  return value;
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 8px;
  padding: 25px;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.close-button {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #666;
}

.modal-title {
  margin-top: 0;
  color: #2c3e50;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.loading-message,
.error-message {
  padding: 20px;
  text-align: center;
}

.error-message {
  color: #e74c3c;
}

.detalle-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.detalle-header h3 {
  margin: 0;
}

.estado-badge {
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

.estado-badge.operativo,
.estado-badge.instalado {
  background-color: #d4edda;
  color: #155724;
}

.estado-badge.en_almacen {
  background-color: #d1ecf1;
  color: #0c5460;
}

.estado-badge.en\ mantenimiento {
  background-color: #fff3cd;
  color: #856404;
}

.estado-badge.fuera\ de\ servicio {
  background-color: #f8d7da;
  color: #721c24;
}

.detalle-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.detalle-group {
  margin-bottom: 20px;
}

.detalle-group h4 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #3498db;
  border-bottom: 1px solid #eee;
  padding-bottom: 5px;
}

.detalle-item {
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid #f5f5f5;
}

.componentes-list {
  display: grid;
  gap: 10px;
}

.componente-item {
  padding: 8px;
  background-color: #f8f9fa;
  border-radius: 4px;
}

.instalado-en {
  margin-top: 20px;
  padding-top: 10px;
  border-top: 1px solid #eee;
  text-align: center;
}

@media (max-width: 768px) {
  .detalle-grid {
    grid-template-columns: 1fr;
  }

  .modal-content {
    width: 95%;
    padding: 15px;
  }
}
</style>
