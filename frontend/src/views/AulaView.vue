<template>
  <div class="container">
    <label for="filtroEdificio" class="filter-label">Filtrar por Edificio:</label>
    <select
  id="filtroEdificio"
  v-model="edificioSeleccionado"
  @change="filtrarAulas"
  class="filter-select"
>
  <option value="">Todos</option>
  <option
    v-for="edificio in edificios"
    :key="edificio.ID_edificio"
    :value="edificio.ID_edificio"
  >
    {{ edificio.nombre }}
  </option>
</select>
    <AulaComponent :aulas="aulas" @refreshAulas="filtrarAulas" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AulaComponent from '@/components/AulaComponent.vue';
import useAulaModule from '@/modulos/AulaModule';
import { getEdificios } from '@/api/edificioApi';

const { aulas, loadAulas, fetchAulasPorEdificio } = useAulaModule();
const edificios = ref<any[]>([]);
const edificioSeleccionado = ref<string | number>("");

const cargarEdificios = async () => {
  try {
    edificios.value = await getEdificios();
  } catch (error) {
    console.error('Error al cargar los edificios:', error);
  }
};

const filtrarAulas = async () => {
  if (edificioSeleccionado.value !== "") {
    await fetchAulasPorEdificio(Number(edificioSeleccionado.value));
  } else {
    await loadAulas();
  }
};

onMounted(async () => {
  await cargarEdificios();
  await loadAulas();
});
</script>

<style scoped>
.container {
  margin-top: 20px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.filter-label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #333;
}
.filter-select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
  color: #333;
  background-color: #fff;
  transition: border-color 0.3s;
}
.filter-select:focus {
  border-color: #007bff;
  outline: none;
}
</style>