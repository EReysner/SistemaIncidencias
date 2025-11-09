<template>
    <div class="incidencia-form-container">
        <div class="card shadow">
            <div class="card-header">
                <h4 class="mb-0">
                    <i class="fas fa-bug me-2"></i>Nuevo Problema
                </h4>
            </div>
            <div class="card-body">
                <form @submit.prevent="guardarProblema">
                    <div class="mb-3">
                        <label class="form-label">Error conocido*</label>
                        <input v-model="form.error_conocido" type="text" class="form-control" required
                            placeholder="Describe el error conocido" />
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Departamento*</label>
                        <select v-model="form.departamento" class="form-select" required>
                            <option disabled value="">Seleccione un departamento</option>
                            <option v-for="dep in departamentos" :key="dep.ID_departamento"
                                :value="dep.ID_departamento">
                                {{ dep.nombreDep }}
                            </option>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Fecha de solicitud*</label>
                        <input v-model="form.fecha_solicitud" type="date" class="form-control" required />
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Estatus*</label>
                        <select v-model="form.estatus" class="form-select" required>
                            <option value="pendiente">Pendiente</option>
                            <option value="solucionado">Solucionado</option>
                        </select>
                    </div>
                    <div v-if="form.estatus === 'solucionado'">
                        <div class="mb-3">
                            <label class="form-label">Fecha terminado</label>
                            <input v-model="form.fecha_terminacion" type="date" class="form-control" />
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Solución</label>
                            <input v-model="form.solucion" type="text" class="form-control"
                                placeholder="Describe la solución (si aplica)" />
                        </div>
                    </div>
                    <div class="action-buttons-container mt-3">
                        <button type="button" @click="limpiarFormulario" class="btn btn-outline-secondary">
                            <i class="fas fa-undo me-1"></i> Limpiar
                        </button>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save me-1"></i> Guardar Problema
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { fetchDepartamentos } from "@/api/departamentoApi";
import { crearProblema } from "@/api/problemasApi";

const departamentos = ref([]);

const router = useRouter();

onMounted(async () => {
    const response = await fetchDepartamentos();
    departamentos.value = response.data ? response.data : response;
});

const form = ref({
    error_conocido: "",
    departamento: "",
    fecha_solicitud: "",
    estatus: "pendiente",
    fecha_terminacion: "",
    solucion: ""
});

async function guardarProblema() {
    try {
        await crearProblema(form.value);
        alert("Problema guardado correctamente");
        limpiarFormulario();
        router.push("/problemas");
    } catch (error) {
        alert("Error al guardar el problema");
        console.error(error);
    }
}
function limpiarFormulario() {
    form.value = {
        error_conocido: "",
        departamento: "",
        fecha_solicitud: "",
        estatus: "pendiente",
        fecha_terminacion: "",
        solucion: ""
    };
}
</script>

<style scoped>
.incidencia-form-container {
    max-width: 800px;
    margin: 1.5rem auto;
}

.card {
    border: none;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
}

.card-header {
    background: #4361ee;
    color: white;
    padding: 0.8rem 1.2rem;
    position: relative;
    overflow: hidden;
}

.card-header:before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: linear-gradient(135deg,
            rgba(255, 255, 255, 0.2) 0%,
            rgba(255, 255, 255, 0) 100%);
}

.card-body {
    padding: 1.2rem 1.5rem;
}

.form-label {
    font-weight: 600;
    margin-bottom: 0.3rem;
    color: #505050;
    font-size: 0.9rem;
}

.form-control,
.form-select {
    padding: 0.5rem 0.8rem;
    border-radius: 8px;
    border: 1px solid #e0e0e0;
    background-color: #f9fafc;
    transition: all 0.3s ease;
    font-size: 0.95rem;
}

.form-control:focus,
.form-select:focus {
    border-color: #4361ee;
    box-shadow: 0 0 0 0.2rem rgba(67, 97, 238, 0.15);
    background-color: white;
}

.form-control::placeholder,
.form-select::placeholder {
    color: #adb5bd;
    font-size: 0.9rem;
}

.text-muted {
    display: block;
    margin-top: 0.3rem;
    font-size: 0.75rem;
}

.action-buttons-container {
    display: flex;
    justify-content: space-between;
    margin-top: 1.5rem;
}

.btn {
    font-weight: 500;
    padding: 0.5rem 1.2rem;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-size: 0.95rem;
}

.btn-primary {
    background-color: #4361ee;
    border-color: #4361ee;
}

.btn-primary:hover {
    background-color: #3850d0;
    border-color: #3850d0;
    transform: translateY(-2px);
    box-shadow: 0 3px 8px rgba(67, 97, 238, 0.3);
}

.btn-outline-secondary {
    color: #6c757d;
    border-color: #6c757d;
}

.btn-outline-secondary:hover {
    background-color: #6c757d;
    color: white;
    transform: translateY(-2px);
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .card-body {
        padding: 1rem;
    }

    .action-buttons-container {
        flex-direction: column;
        gap: 0.8rem;
    }

    .btn {
        width: 100%;
    }
}
</style>