<template>
  <div class="container mt-5">
    <h2>Departamentos</h2>
    <table class="table table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="departamento in departamentos" :key="departamento.ID_departamento">
          <td>{{ departamento.ID_departamento }}</td>
          <td>{{ departamento.nombreDep }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref } from '@vue/reactivity';
import { onMounted } from '@vue/runtime-core';
import { fetchDepartamentos } from '@/api/departamentoApi';

interface Departamento {
  ID_departamento: number;
  nombreDep: string;
}

const departamentos = ref<Departamento[]>([]);

onMounted(async () => {
  departamentos.value = await fetchDepartamentos() as Departamento[];
});
</script>

<style scoped>
.container {
  margin-top: 20px;
}
</style>