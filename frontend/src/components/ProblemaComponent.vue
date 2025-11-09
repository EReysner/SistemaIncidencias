<template>
    <div class="incidencias-container">
        <div class="header-container">
            <h2 class="section-title">
                <i class="fas fa-bug me-2"></i>Problemas
            </h2>
            <RouterLink to="/nuevo-problema" class="btn btn-primary btn-new">
                <i class="fas fa-plus-circle me-2"></i>Nuevo Problema
            </RouterLink>
        </div>

        <div class="filters-panel">
            <div class="search-container">
                <i class="fas fa-search search-icon"></i>
                <input type="text" v-model="searchQuery" placeholder="Buscar problemas..." class="search-input" />
            </div>
            <div class="status-filters">
                <button class="status-chip" :class="{ active: statusFilter === 'todos' }"
                    @click="statusFilter = 'todos'">
                    Todos
                </button>
                <button class="status-chip" :class="{ active: statusFilter === 'pendiente' }"
                    @click="statusFilter = 'pendiente'">
                    <i class="fas fa-hourglass-half me-1 text-warning"></i> Pendientes
                </button>
                <button class="status-chip" :class="{ active: statusFilter === 'solucionado' }"
                    @click="statusFilter = 'solucionado'">
                    <i class="fas fa-check-circle me-1 text-success"></i> Solucionados
                </button>
            </div>
        </div>

        <div class="table-responsive">
            <table class="table incidencias-table">
                <thead>
                    <tr>
                        <th>Error Conocido</th>
                        <th>Estatus</th>
                        <th>Departamento</th>
                        <th>Fecha Solicitud</th>
                        <th v-if="statusFilter !== 'pendiente'">Fecha Terminado</th>
                        <th v-if="statusFilter !== 'pendiente'">Solucion</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="problema in problemasFiltrados" :key="problema.id_problema">
                        <td>{{ problema.error_conocido }}</td>
                        <td>
                            <span class="status-badge" :class="{
                                'status-pendiente': problema.estatus === 'pendiente',
                                'status-solucionado': problema.estatus === 'solucionado'
                            }">
                                {{ problema.estatus }}
                            </span>
                        </td>
                        <td>
                            {{
                                departamentos.find(dep => dep.ID_departamento === problema.id_departamento)?.nombreDep ||
                                'Sin asignar'
                            }}
                        </td>
                        <td>{{ new Date(problema.fecha_solicitud).toLocaleDateString('es-MX') }}</td>
                        <td v-if="statusFilter !== 'pendiente'">
                            {{ problema.fecha_terminacion ? new
                                Date(problema.fecha_terminacion).toLocaleDateString('es-MX') : '-' }}
                        </td>
                        <td v-if="statusFilter !== 'pendiente'">{{ problema.solucion || '-' }}</td>
                        <td class="actions-cell">
                            <button class="btn btn-warning btn-sm me-1" title="Editar"
                                @click="editarProblema(problema)">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-danger btn-sm" title="Eliminar"
                                @click="borrarProblema(problema.id_problema)">
                                <i class="fas fa-trash-alt"></i>
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>


<div v-if="mostrarModalEdicion && problemaEditando" class="modal-overlay">
  <div class="modal-container">
    <div class="modal-header">
      <h3>Editar Problema</h3>
      <button class="close-button" @click="cerrarModalEdicion">&times;</button>
    </div>
    <div class="modal-content">
      <form @submit.prevent="guardarEdicion" v-if="problemaEditando">
        <div class="mb-3">
          <label class="form-label">Error conocido*</label>
          <input v-model="problemaEditando.error_conocido" type="text" class="form-control" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Departamento*</label>
          <select v-model="problemaEditando.id_departamento" class="form-select" required>
            <option disabled value="">Seleccione un departamento</option>
            <option v-for="dep in departamentos" :key="dep.ID_departamento" :value="dep.ID_departamento">
              {{ dep.nombreDep }}
            </option>
          </select>
        </div>
        <div class="mb-3">
          <label class="form-label">Fecha de solicitud*</label>
          <input v-model="problemaEditando.fecha_solicitud" type="date" class="form-control" required />
        </div>
        <div class="mb-3">
          <label class="form-label">Estatus*</label>
          <select v-model="problemaEditando.estatus" class="form-select" required>
            <option value="pendiente">Pendiente</option>
            <option value="solucionado">Solucionado</option>
          </select>
        </div>
        <div v-if="problemaEditando.estatus === 'solucionado'">
          <div class="mb-3">
            <label class="form-label">Fecha terminado</label>
            <input v-model="problemaEditando.fecha_terminacion" type="date" class="form-control" />
          </div>
          <div class="mb-3">
            <label class="form-label">Solución</label>
            <input v-model="problemaEditando.solucion" type="text" class="form-control" />
          </div>
        </div>
        <div class="action-buttons-container mt-3">
          <button type="button" @click="cerrarModalEdicion" class="btn btn-outline-secondary">
            Cancelar
          </button>
          <button type="submit" class="btn btn-primary">
            Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  </div>
</div>
</template>




<script setup lang="ts">
import { onMounted, ref, computed ,watch} from "vue";
import { fetchDepartamentos } from "@/api/departamentoApi";
import { obtenerProblemas, eliminarProblema ,actualizarProblema} from "@/api/problemasApi";

const problemas = ref([]);
const departamentos = ref([]);

onMounted(async () => {
    await cargarProblemas();
    const response = await fetchDepartamentos();
    departamentos.value = response.data ? response.data : response;
});

function formatearFecha(fecha: string) {
    if (!fecha) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return fecha;
    return fecha.split("T")[0];
}

async function cargarProblemas() {
    problemas.value = await obtenerProblemas();
}

async function borrarProblema(id: number) {
    if (confirm("¿Seguro que deseas eliminar este problema?")) {
        await eliminarProblema(id);
        await cargarProblemas();
    }
}

const problemaEditando = ref<any>(null);
const mostrarModalEdicion = ref(false);

function editarProblema(problema: any) {
    problemaEditando.value = {
        ...problema,
        fecha_solicitud: formatearFecha(problema.fecha_solicitud),
        fecha_terminacion: formatearFecha(problema.fecha_terminacion)
    };
    mostrarModalEdicion.value = true;
}

function cerrarModalEdicion() {
    mostrarModalEdicion.value = false;
    problemaEditando.value = null;
}

watch(
  () => problemaEditando?.estatus,
  (nuevo: string) => {
    if (nuevo === "pendiente" && problemaEditando) {
      problemaEditando.solucion = "";
      problemaEditando.fecha_terminacion = "";
    }
  }
);

async function guardarEdicion() {
    try {

        if (problemaEditando.value.estatus === "pendiente") {
            problemaEditando.value.solucion = "";
            problemaEditando.value.fecha_terminacion = "";
        }
        await actualizarProblema(problemaEditando.value.id_problema, problemaEditando.value);
        await cargarProblemas();
        cerrarModalEdicion();
    } catch (error) {
        alert("Error al actualizar el problema");
        console.error(error);
    }
}

const searchQuery = ref("");
const statusFilter = ref("todos");

const problemasFiltrados = computed(() => {
    let lista = problemas.value;
    if (statusFilter.value !== "todos") {
        lista = lista.filter(p => p.estatus === statusFilter.value);
    }
    if (searchQuery.value.trim() !== "") {
        const query = searchQuery.value.toLowerCase();
        lista = lista.filter(
            p =>
                p.error_conocido.toLowerCase().includes(query) ||
                (p.solucion && p.solucion.toLowerCase().includes(query)) ||
                p.departamento.toLowerCase().includes(query)
        );
    }
    return lista;
});
</script>
<style scoped>
.status-badge {
    display: inline-block;
    padding: 0.35rem 0.7rem;
    border-radius: 50px;
    font-size: 0.8rem;
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
}
.status-pendiente {
    background-color: #fff3cd;
    color: #856404;
    border-color: #ffeeba;
}
.status-solucionado {
    background-color: #d4edda;
    color: #155724;
    border-color: #c3e6cb;
}
.incidencias-container {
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
.section-title {
    font-size: 1.75rem;
    font-weight: 700;
    color: #333;
    margin: 0;
}
.btn-new {
    padding: 0.5rem 1.2rem;
    font-weight: 600;
    border-radius: 50px;
    background-color: #4361ee;
    border-color: #4361ee;
    transition: all 0.3s;
}
.btn-new:hover {
    background-color: #3850d0;
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(67, 97, 238, 0.3);
}
.filters-panel {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
}
.search-container {
    position: relative;
    flex: 1;
    max-width: 400px;
    min-width: 250px;
}
.search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #adb5bd;
}
.search-input {
    width: 100%;
    padding: 0.6rem 0.6rem 0.6rem 2.5rem;
    border-radius: 50px;
    border: 1px solid #ced4da;
    font-size: 0.95rem;
    transition: all 0.3s;
}
.search-input:focus {
    outline: none;
    border-color: #4361ee;
    box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.15);
}
.status-filters {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}
.status-chip {
    background-color: #f1f3f5;
    color: #495057;
    border: none;
    border-radius: 50px;
    padding: 0.4rem 0.9rem;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
}
.status-chip:hover {
    background-color: #e9ecef;
}
.status-chip.active {
    background-color: #4361ee;
    color: white;
}
.actions-cell .btn-warning {
    background-color: #ffc107;
    border: none;
    color: #212529;
}
.actions-cell .btn-warning:hover {
    background-color: #e0a800;
    color: #212529;
}
.actions-cell .btn-danger {
    background-color: #dc3545;
    border: none;
    color: #fff;
}
.actions-cell .btn-danger:hover {
    background-color: #b52a37;
    color: #fff;
}
.actions-cell .btn {
    margin-right: 0.2rem;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    transition: background 0.2s, color 0.2s, box-shadow 0.2s;
}
.actions-cell .btn:last-child {
    margin-right: 0;
}
.incidencias-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    margin-bottom: 1rem;
}
.incidencias-table th {
    padding: 1rem;
    font-weight: 600;
    color: #495057;
    background-color: #f8f9fa;
    text-align: left;
    border-bottom: 2px solid #e9ecef;
}
.incidencias-table td {
    padding: 1rem;
    vertical-align: middle;
    border-bottom: 1px solid #e9ecef;
}
.actions-cell {
    white-space: nowrap;
}
.actions-cell .btn {
    padding: 0.3rem 0.5rem;
    border-radius: 6px;
}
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
.modal-container {
    width: 90%;
    max-width: 700px;
    max-height: 90vh;
    background-color: white;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    animation: modal-appear 0.3s ease-out;
}
@keyframes modal-appear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid #e9ecef;
}
.modal-header h3 {
    margin: 0;
    font-weight: 700;
    color: #333;
}
.close-button {
    background: none;
    border: none;
    font-size: 1.75rem;
    line-height: 1;
    padding: 0;
    color: #6c757d;
    cursor: pointer;
    transition: color 0.2s;
}
.close-button:hover {
    color: #333;
}
.modal-content {
    padding: 1.5rem;
    overflow-y: auto;
}
@media (max-width: 768px) {
    .incidencias-container {
        padding: 1rem;
    }
    .header-container {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
    }
    .btn-new {
        width: 100%;
    }
    .filters-panel {
        flex-direction: column;
        align-items: stretch;
    }
    .search-container {
        max-width: none;
    }
    .incidencias-table {
        display: block;
    }
    .incidencias-table thead {
        display: none;
    }
    .incidencias-table tbody {
        display: block;
    }
    .incidencias-table tr {
        display: block;
        border: 1px solid #e9ecef;
        border-radius: 8px;
        margin-bottom: 1rem;
        padding: 1rem;
    }
    .incidencias-table td {
        display: flex;
        padding: 0.5rem 0;
        border: none;
    }
    .incidencias-table td::before {
        content: attr(data-label);
        font-weight: 600;
        width: 120px;
        min-width: 120px;
    }
    .actions-cell {
        justify-content: flex-start !important;
        padding-top: 1rem !important;
    }
}
</style>
