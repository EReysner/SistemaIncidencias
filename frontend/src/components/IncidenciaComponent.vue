<template>
  <div class="incidencias-container">
    <div class="header-container">
      <h2 class="section-title">
        <i class="fas fa-ticket-alt me-2"></i>Incidencias
      </h2>
      <RouterLink to="/nueva-incidencia" class="btn btn-primary btn-new">
        <i class="fas fa-plus-circle me-2"></i>Nueva Incidencia
      </RouterLink>
    </div>

    <div class="filters-panel">
      <div class="search-container">
        <i class="fas fa-search search-icon"></i>
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Buscar incidencias..."
          class="search-input"
          @input="filtrarIncidencias"
        />
      </div>
      <div class="status-filters">
        <button
          class="status-chip"
          :class="{ active: statusFilter === 'all' }"
          @click="setStatusFilter('all')"
        >
          Todas
        </button>
        <button
          class="status-chip"
          :class="{ active: statusFilter === 'open' }"
          @click="setStatusFilter('open')"
        >
          <i class="fas fa-exclamation-circle me-1 text-warning"></i> Abiertas
        </button>
        <button
          class="status-chip"
          :class="{ active: statusFilter === 'inProcess' }"
          @click="setStatusFilter('inProcess')"
        >
          <i class="fas fa-cog me-1 text-primary fa-spin-pulse"></i> En Proceso
        </button>
        <button
          class="status-chip"
          :class="{ active: statusFilter === 'closed' }"
          @click="setStatusFilter('closed')"
        >
          <i class="fas fa-check-circle me-1 text-success"></i> Cerradas
        </button>
        <button
          class="status-chip"
          :class="{ active: statusFilter === 'released' }"
          @click="setStatusFilter('released')"
        >
          <i class="fas fa-star me-1 text-info"></i> Liberadas
        </button>
      </div>
    </div>

    <div class="table-responsive">
      <table
        v-if="incidenciasFiltradas.length > 0"
        class="table incidencias-table"
      >
        <thead>
          <tr>
            <th>Estado</th>
            <th>Título</th>
            <th>Categoría</th>
            <th>Prioridad</th>
            <th>Problema</th>
            <th>Ubicación</th>
            <th>Fecha Inicio</th>
            <th>Fecha Fin</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="incidencia in incidenciasFiltradas"
            :key="incidencia.ID_Incidencia"
            class="incidencia-row"
          >
            <td>
              <span
                class="status-badge"
                :class="
                  getStatusClass(
                    incidencia.Estado ||
                      (incidencia.Fecha_finalizacion
                        ? 'Completada'
                        : 'Pendiente')
                  )
                "
              >
                {{
                  incidencia.Estado ||
                  (incidencia.Fecha_finalizacion ? "Completada" : "Pendiente")
                }}
              </span>
            </td>
            <td class="title-cell">
              <div class="incidencia-title">{{ incidencia.Titulo }}</div>
              <div class="incidencia-id">
                ID: {{ incidencia.ID_Incidencia }}
              </div>
            </td>
            <td class="categoria-cell">
              <div
                v-if="
                  (esTecnico || tipoUsuario === 'Administrativo') &&
                  !incidencia.Fecha_finalizacion &&
                  incidencia.Estado !== 'Liberada'
                "
                class="btn-group btn-group-sm"
              >
                <button
                  class="btn dropdown-toggle"
                  :class="[
                    incidencia.categoria === 'redes'
                      ? 'btn-info'
                      : incidencia.categoria === 'hardware'
                      ? 'btn-warning'
                      : incidencia.categoria === 'software'
                      ? 'btn-primary'
                      : incidencia.categoria === 'telefonia'
                      ? 'btn-success'
                      : 'btn-outline-secondary',
                  ]"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  :disabled="esTecnico"
                >
                  {{ incidencia.categoria || "Categoría" }}
                </button>
                <ul class="dropdown-menu">
                  <li v-for="cat in categorias" :key="cat.value">
                    <a
                      class="dropdown-item"
                      href="#"
                      @click.prevent="cambiarCategoria(incidencia, cat.value)"
                    >
                      {{ cat.label }}
                    </a>
                  </li>
                </ul>
              </div>
              <div v-else>
                <span
                  class="badge"
                  :class="[
                    incidencia.categoria === 'redes'
                      ? 'bg-info'
                      : incidencia.categoria === 'hardware'
                      ? 'bg-warning'
                      : incidencia.categoria === 'software'
                      ? 'bg-primary'
                      : incidencia.categoria === 'telefonia'
                      ? 'bg-success'
                      : 'bg-secondary',
                  ]"
                >
                  {{ incidencia.categoria || "Sin categoría" }}
                </span>
              </div>
            </td>
            <td>
              <div
                v-if="
                  (esTecnico || tipoUsuario === 'Administrativo') &&
                  !incidencia.Fecha_finalizacion &&
                  incidencia.Estado !== 'Liberada'
                "
                class="btn-group btn-group-sm me-1"
              >
                <button
                  class="btn dropdown-toggle"
                  :class="[
                    incidencia.Prioridad === 'Alta'
                      ? 'btn-danger'
                      : incidencia.Prioridad === 'Media'
                      ? 'btn-warning'
                      : incidencia.Prioridad === 'Baja'
                      ? 'btn-success'
                      : 'btn-secondary',
                  ]"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  :disabled="esTecnico"
                >
                  {{ incidencia.Prioridad || "Prioridad" }}
                </button>
                <ul class="dropdown-menu">
                  <li>
                    <a
                      class="dropdown-item"
                      href="#"
                      @click.prevent="cambiarPrioridad(incidencia, 'Baja')"
                      >Baja</a
                    >
                  </li>
                  <li>
                    <a
                      class="dropdown-item"
                      href="#"
                      @click.prevent="cambiarPrioridad(incidencia, 'Media')"
                      >Media</a
                    >
                  </li>
                  <li>
                    <a
                      class="dropdown-item"
                      href="#"
                      @click.prevent="cambiarPrioridad(incidencia, 'Alta')"
                      >Alta</a
                    >
                  </li>
                </ul>
              </div>
            </td>
            <td>
              <div
                v-if="
                  (esTecnico || tipoUsuario === 'Administrativo') &&
                  !incidencia.Fecha_finalizacion
                "
                class="btn-group btn-group-sm me-1"
              >
                <button
                  :class="[
                    'btn',
                    'dropdown-toggle',
                    incidencia.ID_problema || incidencia.ID_Problema
                      ? 'btn-primary'
                      : 'btn-outline-primary',
                  ]"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  :disabled="esTecnico"
                >
                  {{
                    obtenerNombreProblema(
                      incidencia.ID_problema || incidencia.ID_Problema
                    ) || "Seleccionar problema"
                  }}
                </button>
                <ul class="dropdown-menu">
                  <li v-if="problemasSolucionados.length === 0">
                    <span class="dropdown-item-text text-muted">
                      No hay problemas solucionados disponibles
                    </span>
                  </li>
                  <li
                    v-for="problema in problemasSolucionados"
                    :key="problema.id_problema || problema.ID_Problema"
                  >
                    <a
                      class="dropdown-item"
                      href="#"
                      @click.prevent="
                        cambiarProblema(
                          incidencia,
                          problema.id_problema || problema.ID_Problema
                        )
                      "
                    >
                      {{ problema.error_conocido || problema.Nombre }}
                    </a>
                  </li>
                </ul>
              </div>
              <div v-else>
                {{
                  obtenerNombreProblema(
                    incidencia.ID_problema || incidencia.ID_Problema
                  ) || "Sin problema"
                }}
              </div>
            </td>
            <td>
              <div class="location-info">
                <i class="fas fa-map-marker-alt location-icon"></i>
                <span>Aula: {{ incidencia.ID_aula }}</span>
              </div>
              <div class="equipment-info">
                <i class="fas fa-desktop equipment-icon"></i>
                <span
                  >Equipo:
                  {{
                    incidencia.ID_Computadora ||
                    incidencia.ID_Proyector ||
                    incidencia.ID_Impresora
                  }}</span
                >
              </div>
            </td>
            <td>{{ formatDate(incidencia.Fecha_inicio) }}</td>
            <td>
              {{
                incidencia.Fecha_finalizacion
                  ? formatDate(incidencia.Fecha_finalizacion)
                  : "-"
              }}
            </td>
            <td class="actions-cell">
              <button
                class="btn btn-info btn-sm me-1"
                @click="verDetalles(incidencia)"
                title="Ver detalles"
              >
                <i class="fas fa-info-circle"></i>
              </button>
              <div
                v-if="
                  (esTecnico ||
                    tipoUsuario === 'Administrativo' ||
                    incidencia.ID_usuario === usuarioId) &&
                  !incidencia.Fecha_finalizacion &&
                  incidencia.Estado !== 'Completada' &&
                  incidencia.Estado !== 'Liberada'
                "
                class="btn-group btn-group-sm me-1"
              >
                <button
                  class="btn dropdown-toggle"
                  :class="[
                    incidencia.Estado === 'Pendiente'
                      ? 'btn-secondary'
                      : incidencia.Estado === 'En Proceso'
                      ? 'btn-primary'
                      : incidencia.Estado === 'Completada'
                      ? 'btn-success'
                      : incidencia.Estado === 'Liberado'
                      ? 'btn-info'
                      : 'btn-warning',
                  ]"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  @click="debugDropdown(incidencia)"
                >
                  {{
                    incidencia.Estado ||
                    (incidencia.Fecha_finalizacion ? "Completada" : "Pendiente")
                  }}
                </button>
                <ul class="dropdown-menu">
                  <template
                    v-if="esTecnico || tipoUsuario === 'Administrativo'"
                  >
                    <li>
                      <a
                        class="dropdown-item"
                        href="#"
                        @click.prevent="cambiarEstado(incidencia, 'Pendiente')"
                        >Pendiente</a
                      >
                    </li>
                    <li>
                      <a
                        class="dropdown-item"
                        href="#"
                        @click.prevent="cambiarEstado(incidencia, 'En Proceso')"
                        >En Proceso</a
                      >
                    </li>
                    <li>
                      <a
                        class="dropdown-item"
                        href="#"
                        @click.prevent="cambiarEstado(incidencia, 'Completada')"
                        >Completada</a
                      >
                    </li>
                  </template>
                  <template v-else-if="incidencia.ID_usuario === usuarioId">
                    <li>
                      <a
                        class="dropdown-item"
                        href="#"
                        @click.prevent="cambiarEstado(incidencia, 'Pendiente')"
                        >Pendiente</a
                      >
                    </li>
                    <li>
                      <a
                        class="dropdown-item"
                        href="#"
                        @click.prevent="cambiarEstado(incidencia, 'Completada')"
                        >Completada</a
                      >
                    </li>
                  </template>
                </ul>
              </div>
              <button
                v-if="
                  incidencia.Fecha_finalizacion &&
                  !incidencia.Evaluacion &&
                  incidencia.ID_usuario === usuarioId
                "
                class="btn btn-success btn-sm me-1"
                @click="abrirModalEvaluacion(incidencia)"
                title="Evaluar"
              >
                <i class="fas fa-star"></i>
              </button>
              <div class="btn-group btn-group-sm me-1">
                <button
                  class="btn tecnico-btn"
                  :class="[
                    incidencia.ID_tecnico
                      ? 'btn-success'
                      : incidencia.categoria
                      ? 'btn-outline-primary'
                      : 'btn-outline-secondary',
                  ]"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  title="Asignar técnico"
                  :disabled="
                    incidencia.Estado === 'Completada' ||
                    incidencia.Estado === 'Liberada' ||
                    tipoUsuario === 'Profesor' ||
                    tipoUsuario === 'Estudiante' ||
                    esTecnico
                  "
                >
                  <div class="tecnico-btn-content">
                    <i class="fas fa-user-cog"></i>
                    <div class="tecnico-info">
                      <div
                        v-if="incidencia.ID_tecnico"
                        class="tecnico-asignado"
                      >
                        <span class="tecnico-nombre">
                          {{
                            tecnicos.find(
                              (t: Tecnico) =>
                                t.ID_tecnico === incidencia.ID_tecnico
                            )?.Nombre || "Técnico asignado"
                          }}
                        </span>
                      </div>
                      <div v-else class="sin-tecnico">
                        <span v-if="incidencia.categoria">
                          Asignar técnico
                        </span>
                        <span v-else> Sin categoría </span>
                      </div>
                    </div>
                  </div>
                </button>
                <ul class="dropdown-menu dropdown-menu-tecnicos">
                  <li v-if="!incidencia.categoria" class="dropdown-header">
                    <i
                      class="fas fa-exclamation-triangle text-warning me-2"
                    ></i>
                    Selecciona una categoría primero
                  </li>
                  <li
                    v-else-if="
                      obtenerTecnicosPorCategoria(incidencia.categoria)
                        .length === 0
                    "
                    class="dropdown-header"
                  >
                    <i class="fas fa-info-circle text-info me-2"></i>
                    No hay técnicos especializados en {{ incidencia.categoria }}
                  </li>
                  <template v-else>
                    <li class="dropdown-header">
                      <i class="fas fa-users text-primary me-2"></i>
                      Técnicos especializados en {{ incidencia.categoria }}
                    </li>
                    <li v-if="incidencia.ID_tecnico"></li>
                    <li v-if="incidencia.ID_tecnico">
                      <hr class="dropdown-divider" />
                    </li>
                    <li
                      v-for="tecnico in obtenerTecnicosPorCategoria(
                        incidencia.categoria
                      )"
                      :key="tecnico.ID_tecnico"
                    >
                      <a
                        class="dropdown-item tecnico-item"
                        :class="{
                          active: tecnico.ID_tecnico === incidencia.ID_tecnico,
                        }"
                        href="#"
                        @click.prevent="
                          asignarTecnico(incidencia, tecnico.ID_tecnico)
                        "
                      >
                        <div class="tecnico-card">
                          <div class="tecnico-avatar">
                            <i class="fas fa-user-circle"></i>
                          </div>
                          <div class="tecnico-details">
                            <div class="tecnico-nombre-especialidad">
                              <strong>{{ tecnico.Nombre }}</strong>
                              <span class="badge bg-primary ms-2">{{
                                tecnico.Especialidad
                              }}</span>
                            </div>
                            <div class="tecnico-stats">
                              <div class="calificacion" style="color: #000">
                                <i class="fas fa-star text-warning me-1"></i>
                                <span>{{ tecnico.Calificacion || "N/A" }}</span>
                              </div>
                              <div class="email">
                                <i class="fas fa-envelope text-muted me-1"></i>
                                <small class="text-muted">{{
                                  tecnico.Email
                                }}</small>
                              </div>
                            </div>
                            <div
                              v-if="
                                tecnico.ID_tecnico === incidencia.ID_tecnico
                              "
                              class="asignado-badge"
                            >
                              <i
                                class="fas fa-check-circle text-success me-1"
                              ></i>
                              <small class="text-success fw-bold"
                                >Asignado actualmente</small
                              >
                            </div>
                          </div>
                        </div>
                      </a>
                    </li>
                  </template>
                </ul>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Mensaje cuando no hay incidencias -->
      <div v-else class="no-data-container">
        <div class="no-data-icon">
          <i class="fas fa-clipboard-list"></i>
        </div>
        <h3>No hay incidencias que mostrar</h3>
        <p>{{ obtenerMensajeNoIncidencias() }}</p>
        <RouterLink to="/nueva-incidencia" class="btn btn-primary mt-3">
          <i class="fas fa-plus-circle me-2"></i>Crear nueva incidencia
        </RouterLink>
      </div>
    </div>

    <!-- Modal de detalles -->
    <div v-if="modalVisible" class="modal-overlay" @click="cerrarModal">
      <div class="modal-container" @click.stop>
        <div class="modal-header">
          <h3>Detalles de Incidencia</h3>
          <button class="close-button" @click="cerrarModal">&times;</button>
        </div>
        <div class="modal-content">
          <div v-if="incidenciaSeleccionada" class="incidencia-details">
            <div class="detail-header">
              <span
                class="status-badge"
                :class="
                  getStatusClass(
                    incidenciaSeleccionada.Estado ||
                      (incidenciaSeleccionada.Fecha_finalizacion
                        ? 'Completada'
                        : 'Pendiente')
                  )
                "
              >
                {{
                  incidenciaSeleccionada.Estado ||
                  (incidenciaSeleccionada.Fecha_finalizacion
                    ? "Completada"
                    : "Pendiente")
                }}
              </span>
              <h4 class="detail-title">{{ incidenciaSeleccionada.Titulo }}</h4>
              <span class="incidencia-id"
                >ID: {{ incidenciaSeleccionada.ID_Incidencia }}</span
              >
            </div>

            <div class="detail-section">
              <h5><i class="fas fa-align-left me-2"></i>Descripción</h5>
              <p class="detail-description">
                {{ incidenciaSeleccionada.Descripcion }}
              </p>
            </div>

            <div class="details-grid">
              <div class="detail-section">
                <h5><i class="fas fa-calendar-alt me-2"></i>Fechas</h5>
                <div class="detail-item">
                  <span class="detail-label">Fecha de apertura:</span>
                  <span class="detail-value">{{
                    formatDate(incidenciaSeleccionada.Fecha_inicio)
                  }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Fecha de cierre:</span>
                  <span class="detail-value">{{
                    incidenciaSeleccionada.Fecha_finalizacion
                      ? formatDate(incidenciaSeleccionada.Fecha_finalizacion)
                      : "Pendiente"
                  }}</span>
                </div>
              </div>

              <div class="detail-section">
                <h5><i class="fas fa-map-marker-alt me-2"></i>Ubicación</h5>
                <div class="detail-item">
                  <span class="detail-label">Aula:</span>
                  <span class="detail-value">{{
                    incidenciaSeleccionada.ID_aula
                  }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">Equipo:</span>
                  <span class="detail-value">{{
                    incidenciaSeleccionada.ID_Computadora ||
                    incidenciaSeleccionada.ID_Proyector ||
                    incidenciaSeleccionada.ID_Impresora
                  }}</span>
                </div>
              </div>
            </div>

            <!-- Sección para técnicos -->
            <div
              v-if="
                (esTecnico || tipoUsuario === 'Administrativo') &&
                !incidenciaSeleccionada.Fecha_finalizacion &&
                incidenciaSeleccionada.Estado !== 'Liberada'
              "
              class="detail-section"
            >
              <h5><i class="fas fa-tools me-2"></i>Gestión de la incidencia</h5>
              <div class="d-flex gap-2 mt-3">
                <button
                  class="btn btn-outline-secondary"
                  :class="{
                    'btn-secondary text-white':
                      incidenciaSeleccionada.Estado === 'Pendiente',
                  }"
                  @click="cambiarEstado(incidenciaSeleccionada, 'Pendiente')"
                >
                  <i class="fas fa-hourglass-start me-1"></i> Pendiente
                </button>
                <button
                  class="btn btn-outline-primary"
                  :class="{
                    'btn-primary text-white':
                      incidenciaSeleccionada.Estado === 'En Proceso',
                  }"
                  @click="cambiarEstado(incidenciaSeleccionada, 'En Proceso')"
                >
                  <i class="fas fa-cog me-1 fa-spin-pulse"></i> En Proceso
                </button>
                <button
                  class="btn btn-outline-success"
                  @click="cambiarEstado(incidenciaSeleccionada, 'Completada')"
                >
                  <i class="fas fa-check-circle me-1"></i> Completar
                </button>
              </div>
            </div>

            <div
              v-if="incidenciaSeleccionada.Fecha_finalizacion"
              class="detail-section"
            >
              <h5><i class="fas fa-star me-2"></i>Evaluación</h5>
              <div
                v-if="incidenciaSeleccionada.Evaluacion"
                class="stars-container"
              >
                <i
                  v-for="n in 5"
                  :key="n"
                  class="fas fa-star"
                  :class="{ active: n <= incidenciaSeleccionada.Evaluacion }"
                ></i>
                <span class="ms-2"
                  >({{ incidenciaSeleccionada.Evaluacion }} de 5)</span
                >
              </div>
              <div v-else class="pending-evaluation">
                <p>Evaluación pendiente</p>
                <button
                  v-if="
                    puedeEditar(incidenciaSeleccionada) &&
                    tipoUsuario === usuarioId
                  "
                  class="btn btn-outline-primary btn-sm"
                  @click="abrirModalEvaluacion(incidenciaSeleccionada)"
                >
                  <i class="fas fa-star me-1"></i> Evaluar ahora
                </button>
              </div>
            </div>

            <div class="modal-footer">
              <button class="btn btn-secondary" @click="cerrarModal">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div
    v-if="mostrarModalEvaluacion"
    class="modal-overlay"
    @click="cerrarModalEvaluacion"
  >
    <div class="modal-container" @click.stop>
      <div class="modal-header">
        <h3>Evaluar Incidencia</h3>
        <button class="close-button" @click="cerrarModalEvaluacion">
          &times;
        </button>
      </div>
      <div class="modal-content">
        <div>
          <label>Calificación:</label>
          <span
            v-for="n in 5"
            :key="n"
            @click="calificacion = n"
            style="cursor: pointer"
          >
            <i
              class="fas fa-star"
              :class="{ 'text-warning': n <= calificacion }"
            ></i>
          </span>
        </div>
        <button class="btn btn-primary mt-3" @click="guardarEvaluacion">
          Guardar Evaluación
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import {
  getIncidencias,
  cambiarEstadoIncidencia as cambiarEstadoIncidenciaApi,
  cambiarTecnicoIncidencia,
  cambiarPrioridadIncidencia,
  cambiarProblemaIncidencia,
  cambiarCategoriaIncidencia,
} from "@/api/incidenciaApi";
import { getUsuarios } from "@/api/usuarioApi";
import { getTecnicos } from "@/api/tecnicoApi";
import { obtenerProblemas } from "@/api/problemasApi";
import { getAuth } from "firebase/auth";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useRouter } from "vue-router";
import axios from "axios";

// Interfaces
interface Incidencia {
  ID_Incidencia: number;
  Titulo: string;
  Descripcion: string;
  Fecha_inicio: string;
  Fecha_finalizacion: string | null;
  ID_aula: number;
  ID_usuario: number;
  ID_tecnico?: number;
  Estado?: string;
  Prioridad?: string;
  categoria?: string; // Nuevo campo: redes, hardware, software, telefonia
  ID_problema?: number; // Cambiado a minúscula para coincidir con la BD
  ID_Problema?: number; // Mantener compatibilidad con datos existentes
  ID_Computadora?: number;
  ID_Proyector?: number;
  ID_Impresora?: number;
  Evaluacion?: number;
}

interface Tecnico {
  ID_tecnico: number;
  Nombre: string;
  Especialidad: string;
  Email: string;
  Calificacion: number;
}

interface Problema {
  id_problema?: number;
  ID_Problema?: number;
  error_conocido?: string;
  Nombre?: string;
  estatus?: string;
  id_departamento?: number;
  fecha_solicitud?: string;
  fecha_terminacion?: string;
  solucion?: string;
}

const router = useRouter();
const incidencias = ref<Incidencia[]>([]);
const tecnicos = ref<Tecnico[]>([]);
const problemas = ref<Problema[]>([]);
const usuarioId = ref<number | null>(null);
const tipoUsuario = ref<string | null>(null);
const esTecnico = ref<boolean>(false);
const searchQuery = ref("");
const statusFilter = ref("all");
const modalVisible = ref(false);
const incidenciaSeleccionada = ref<Incidencia | null>(null);
const mostrarModalEvaluacion = ref(false);
const incidenciaParaEvaluar = ref<Incidencia | null>(null);
const calificacion = ref(0);

function abrirModalEvaluacion(incidencia: Incidencia) {
  incidenciaParaEvaluar.value = incidencia;
  calificacion.value = 0;
  mostrarModalEvaluacion.value = true;
}

function cerrarModalEvaluacion() {
  mostrarModalEvaluacion.value = false;
  incidenciaParaEvaluar.value = null;
  calificacion.value = 0;
}

const categorias = [
  { value: "redes", label: "Redes" },
  { value: "hardware", label: "Hardware" },
  { value: "software", label: "Software" },
  { value: "telefonia", label: "Telefonía" },
];

const problemasSolucionados = computed(() => {
  return problemas.value.filter(
    (problema: Problema) => problema.estatus === "solucionado"
  );
});

const obtenerTecnicosPorCategoria = (categoria: string | undefined) => {
  if (!categoria) return tecnicos.value;

  return tecnicos.value.filter(
    (tecnico: Tecnico) =>
      tecnico.Especialidad?.toLowerCase() === categoria.toLowerCase()
  );
};

const incidenciasFiltradas = computed(() => {
  let resultado = [...incidencias.value];

  if (searchQuery.value.trim() !== "") {
    const query = searchQuery.value.toLowerCase().trim();

    resultado = resultado.filter((inc) => {
      const titleMatch = inc.Titulo
        ? inc.Titulo.toLowerCase().includes(query)
        : false;
      const descMatch = inc.Descripcion
        ? inc.Descripcion.toLowerCase().includes(query)
        : false;
      const idMatch = inc.ID_Incidencia
        ? inc.ID_Incidencia.toString().includes(query)
        : false;

      return titleMatch || descMatch || idMatch;
    });
  } 
  if (statusFilter.value === "open") {
    resultado = resultado.filter(
      (inc) => !inc.Fecha_finalizacion && inc.Estado !== "En Proceso"
    );
  } else if (statusFilter.value === "inProcess") {
    resultado = resultado.filter((inc) => inc.Estado === "En Proceso");
  } else if (statusFilter.value === "closed") {
    resultado = resultado.filter(
      (inc) => !!inc.Fecha_finalizacion || inc.Estado === "Completada"
    );
  } else if (statusFilter.value === "released") {
    resultado = resultado.filter((inc) => inc.Estado === "Liberada");
  }

  return resultado;
});

onMounted(async () => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      try {
        const usuarios = await getUsuarios();

        const usuarioActual = usuarios.find((u: any) => u.Email === user.email);

        if (usuarioActual) {
          usuarioId.value = usuarioActual.ID_usuario;
          console.log("Usuario autenticado:", usuarioActual);
          tipoUsuario.value = usuarioActual.TipoUsuario;
          esTecnico.value = usuarioActual.TipoUsuario === "Técnico";
        } else {
          const { getFirestore, collection, query, where, getDocs } =
            await import("firebase/firestore");
          const db = getFirestore();

          const tecnicosRef = collection(db, "tecnicos");
          const q = query(tecnicosRef, where("Email", "==", user.email));
          const querySnapshot = await getDocs(q);

          if (!querySnapshot.empty) {
            const tecnicoDoc = querySnapshot.docs[0].data();
            usuarioId.value = tecnicoDoc.ID_tecnico;
            tipoUsuario.value = "Técnico"; 
            esTecnico.value = true;
            console.log(
              "Usuario encontrado en la colección de técnicos:",
              tecnicoDoc
            );
          } else {
            throw new Error(
              "El usuario autenticado no está registrado en el sistema (ni como usuario ni como técnico)."
            );
          }
        }

        const todasLasIncidencias = (await getIncidencias()) as Incidencia[];
        tecnicos.value = await getTecnicos();

        let problemasData = await obtenerProblemas();

        problemas.value = problemasData.map((problema: any) => {
          if (
            problema.ID_Problema !== undefined &&
            problema.id_problema === undefined
          ) {
            problema.id_problema = problema.ID_Problema;
          }

          if (
            problema.Nombre !== undefined &&
            problema.error_conocido === undefined
          ) {
            problema.error_conocido = problema.Nombre;
          }

          return problema;
        });

        console.log("Problemas obtenidos (normalizados):", problemas.value);

        if (
          tipoUsuario.value === "Estudiante" ||
          tipoUsuario.value === "Profesor"
        ) {
          incidencias.value = todasLasIncidencias.filter(
            (incidencia) => incidencia.ID_usuario === usuarioId.value
          );
        } else if (
          tipoUsuario.value === "Administrativo" ||
          tipoUsuario.value === "Secretaria"
        ) {
          incidencias.value = todasLasIncidencias;
        } else if (tipoUsuario.value === "Técnico") {
          incidencias.value = todasLasIncidencias.filter(
            (incidencia) => incidencia.ID_tecnico === usuarioId.value
          );
        } else {
          console.error("Tipo de usuario no reconocido.");
        }
      } catch (error) {
        console.error("Error al buscar usuario:", error);
        throw error;
      }
    } else {
      console.error("No hay un usuario autenticado.");
    }
  } catch (error) {
    console.error("Error al cargar incidencias:", error);
  }
});

const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "-";
  }
  return format(date, "dd MMM yyyy", { locale: es });
};

const setStatusFilter = (status: string) => {
  statusFilter.value = status;
};

const filtrarIncidencias = () => {
};

const verDetalles = (incidencia: Incidencia) => {
  incidenciaSeleccionada.value = incidencia;
  modalVisible.value = true;
};

const cerrarModal = () => {
  modalVisible.value = false;
};

const puedeEditar = (incidencia: Incidencia) => {
  return (
    incidencia.ID_usuario === usuarioId.value ||
    tipoUsuario.value === "Administrativo" ||
    tipoUsuario.value === "Secretaria"
  );
};

const necesitaEvaluacion = (incidencia: Incidencia) => {
  const tieneFinalizacion = !!incidencia.Fecha_finalizacion;
  const sinEvaluacion = !incidencia.Evaluacion;
  const puedeEvaluar =
    incidencia.ID_usuario === usuarioId.value ||
    tipoUsuario.value === "Administrativo" ||
    tipoUsuario.value === "Secretaria";

  console.log("⭐ Verificando si necesita evaluación:", {
    incidenciaId: incidencia.ID_Incidencia,
    tieneFinalizacion,
    sinEvaluacion,
    puedeEvaluar,
    evaluacion: incidencia.Evaluacion,
    resultado: tieneFinalizacion && sinEvaluacion && puedeEvaluar,
  });

  return tieneFinalizacion && sinEvaluacion && puedeEvaluar;
};

const debugDropdown = (incidencia: Incidencia) => {
  console.log("🔧 Debug del dropdown de estado:", {
    incidenciaId: incidencia.ID_Incidencia,
    estado: incidencia.Estado,
    fechaFinalizacion: incidencia.Fecha_finalizacion,
    evaluacion: incidencia.Evaluacion,
    usuarioIncidencia: incidencia.ID_usuario,
    usuarioActual: usuarioId.value,
    tipoUsuario: tipoUsuario.value,
    esTecnico: esTecnico.value,
  });
};

async function guardarEvaluacion() {
  if (!incidenciaParaEvaluar.value) return;
  try {
    await axios.put(
      `http://localhost:3001/api/incidencias/${incidenciaParaEvaluar.value.ID_Incidencia}/evaluar`,
      {
        evaluacion: calificacion.value,
      }
    );

    if (incidenciaParaEvaluar.value.Estado === "Completada") {
      try {
        await cambiarEstadoIncidenciaApi(
          incidenciaParaEvaluar.value.ID_Incidencia,
          "Liberada"
        );
        alert("¡Evaluación guardada e incidencia liberada automáticamente!");
      } catch (estadoError) {
        console.error("Error al cambiar estado a Liberada:", estadoError);
        alert(
          "¡Evaluación guardada! Sin embargo, hubo un error al liberar automáticamente la incidencia."
        );
      }
    } else {
      alert("¡Evaluación guardada!");
    }

    cerrarModalEvaluacion();
    const todasLasIncidencias = (await getIncidencias()) as Incidencia[];
    if (
      tipoUsuario.value === "Estudiante" ||
      tipoUsuario.value === "Profesor"
    ) {
      incidencias.value = todasLasIncidencias.filter(
        (inc) => inc.ID_usuario === usuarioId.value
      );
    } else if (tipoUsuario.value === "Técnico") {
      incidencias.value = todasLasIncidencias.filter(
        (inc) => inc.ID_tecnico === usuarioId.value
      );
    } else {
      incidencias.value = todasLasIncidencias;
    }
  } catch (error) {
    console.error("Error al guardar la evaluación:", error);
    alert("Error al guardar la evaluación");
  }
}
const obtenerMensajeNoIncidencias = () => {
  if (searchQuery.value || statusFilter.value !== "all") {
    return "No se encontraron incidencias con los filtros aplicados.";
  }

  if (tipoUsuario.value === "Estudiante" || tipoUsuario.value === "Profesor") {
    return "No has creado ninguna incidencia todavía.";
  }

  return "No hay incidencias registradas en el sistema.";
};

const obtenerNombreProblema = (
  idProblema: number | null | undefined
): string | null => {
  if (!idProblema) return null;

  const problema = problemas.value.find(
    (p: Problema) =>
      p.ID_Problema === idProblema || p.id_problema === idProblema
  );

  if (!problema) return null;

  return problema.error_conocido || problema.Nombre || null;
};

const getStatusClass = (estado: string) => {
  switch (estado) {
    case "Pendiente":
      return "status-open";
    case "En Proceso":
      return "status-process";
    case "Completada":
    case "Cerrada":
      return "status-closed";
    case "Liberada":
      return "status-liberado";
    default:
      return "status-open";
  }
};

const asignarTecnico = async (
  incidencia: Incidencia,
  idTecnico: number | null
) => {
  try {
    const accion = idTecnico ? "Asignando" : "Desasignando";
    console.log(
      `${accion} técnico ${idTecnico || ""} ${
        idTecnico ? "a" : "de"
      } la incidencia ${incidencia.ID_Incidencia}`
    ); 
    const resultado = await cambiarTecnicoIncidencia(
      incidencia.ID_Incidencia,
      idTecnico || 0 
    );

    console.log("Respuesta de la API:", resultado.data);

    
    console.log("Recargando incidencias desde el servidor...");
    const todasLasIncidencias = (await getIncidencias()) as Incidencia[];
    console.log("Incidencias recargadas:", todasLasIncidencias);

    if (
      tipoUsuario.value === "Estudiante" ||
      tipoUsuario.value === "Profesor"
    ) {
      incidencias.value = todasLasIncidencias.filter(
        (inc) => inc.ID_usuario === usuarioId.value
      );
    } else {
      incidencias.value = todasLasIncidencias;
    } 
    if (idTecnico) {
      const tecnico = tecnicos.value.find(
        (t: Tecnico) => t.ID_tecnico === idTecnico
      );
      console.log(
        `Técnico ${tecnico?.Nombre || idTecnico} asignado correctamente`
      );
    } else {
      console.log("Técnico desasignado correctamente");
    }
  } catch (error) {
    console.error("Error al asignar/desasignar técnico:", error);
  }
};


const cambiarPrioridad = async (
  incidencia: Incidencia,
  nuevaPrioridad: string
) => {
  try {
    console.log(
      `Intentando cambiar la prioridad de la incidencia ${incidencia.ID_Incidencia} a ${nuevaPrioridad}`
    );
    const resultado = await cambiarPrioridadIncidencia(
      incidencia.ID_Incidencia,
      nuevaPrioridad
    );

    if (resultado && resultado.success !== false) {
      incidencia.Prioridad = nuevaPrioridad;
      console.log("Respuesta del cambio de prioridad:", resultado);
    } else {
      alert("No se pudo cambiar la prioridad. Intenta de nuevo.");
    }
  } catch (error) {
    console.error("Error al cambiar la prioridad:", error);
    alert("Ocurrió un error al cambiar la prioridad.");
  }
};


const cambiarProblema = async (incidencia: Incidencia, idProblema: number) => {
  try {
    console.log(
      `Intentando cambiar el problema de la incidencia ${incidencia.ID_Incidencia} a ID: ${idProblema}`
    );

    
    const resultado = await cambiarProblemaIncidencia(
      incidencia.ID_Incidencia,
      idProblema
    );

    console.log("Respuesta del servidor:", resultado);

    if (resultado && resultado.success !== false) {
      console.log("Problema asignado correctamente en el servidor");

      console.log("Recargando incidencias desde el servidor...");
      const todasLasIncidencias = (await getIncidencias()) as Incidencia[];
      console.log("Incidencias recargadas:", todasLasIncidencias);

      if (
        tipoUsuario.value === "Estudiante" ||
        tipoUsuario.value === "Profesor"
      ) {
        incidencias.value = todasLasIncidencias.filter(
          (inc) => inc.ID_usuario === usuarioId.value
        );
      } else if (tipoUsuario.value === "Técnico") {
        incidencias.value = todasLasIncidencias.filter(
          (inc) => inc.ID_tecnico === usuarioId.value
        );
      } else {
        incidencias.value = todasLasIncidencias;
      }

      const incidenciaActualizada = todasLasIncidencias.find(
        (inc) => inc.ID_Incidencia === incidencia.ID_Incidencia
      );

      console.log(
        "Incidencia encontrada después de recargar:",
        incidenciaActualizada
      );

      if (incidenciaActualizada) {
        Object.assign(incidencia, incidenciaActualizada);
        console.log("Incidencia local actualizada:", incidencia);
        console.log(
          "ID_problema en incidencia actualizada:",
          incidenciaActualizada.ID_problema || incidenciaActualizada.ID_Problema
        );
        console.log(
          "Nombre del problema:",
          obtenerNombreProblema(
            incidenciaActualizada.ID_problema ||
              incidenciaActualizada.ID_Problema
          )
        );
      }

      if (
        incidenciaActualizada &&
        incidenciaSeleccionada.value &&
        incidenciaSeleccionada.value.ID_Incidencia ===
          incidenciaActualizada.ID_Incidencia
      ) {
        incidenciaSeleccionada.value = { ...incidenciaActualizada };
        console.log(
          "Incidencia seleccionada actualizada:",
          incidenciaSeleccionada.value
        );
      }

      alert("Problema asignado correctamente");
    } else {
      console.error("La operación falló:", resultado);
      alert("No se pudo cambiar el problema. Intenta de nuevo.");
    }
  } catch (error) {
    console.error("Error al cambiar el problema:", error);
    alert("Ocurrió un error al cambiar el problema.");
  }
};

const cambiarEstado = async (incidencia: Incidencia, nuevoEstado: string) => {
  try {
    if (nuevoEstado === "Liberado") {
      console.log("Validando liberación de incidencia:", {
        incidenciaId: incidencia.ID_Incidencia,
        estadoActual: incidencia.Estado,
        usuarioIncidencia: incidencia.ID_usuario,
        usuarioActual: usuarioId.value,
        evaluacion: incidencia.Evaluacion,
        tieneEvaluacion: !!incidencia.Evaluacion,
      });

      if (incidencia.Estado !== "Completada") {
        alert("Solo se puede liberar una incidencia que esté completada");
        return;
      }

      if (incidencia.ID_usuario !== usuarioId.value) {
        alert("Solo el usuario que creó la incidencia puede liberarla");
        return;
      }

      if (
        incidencia.Evaluacion === null ||
        incidencia.Evaluacion === undefined
      ) {
        alert("Debe evaluar la incidencia antes de liberarla");
        return;
      }
    }

    const idTecnicoParaEnviar = esTecnico.value ? usuarioId.value : undefined;

    const idUsuarioSolicitante =
      nuevoEstado === "Liberado" ? usuarioId.value : undefined;

    console.log(
      `Intentando cambiar el estado de la incidencia ${incidencia.ID_Incidencia} a ${nuevoEstado}`
    );
    console.log(`Datos a enviar:`, {
      idIncidencia: incidencia.ID_Incidencia,
      estado: nuevoEstado,
      idTecnico: idTecnicoParaEnviar,
      idUsuarioSolicitante,
    }); 
    const resultado = await cambiarEstadoIncidenciaApi(
      incidencia.ID_Incidencia,
      nuevoEstado,
      idTecnicoParaEnviar
    );
    console.log("Respuesta del cambio de estado:", resultado);

    console.log("Recargando incidencias desde el servidor...");
    const todasLasIncidencias = (await getIncidencias()) as Incidencia[];
    console.log("Incidencias recargadas:", todasLasIncidencias);

    if (
      tipoUsuario.value === "Estudiante" ||
      tipoUsuario.value === "Profesor"
    ) {
      incidencias.value = todasLasIncidencias.filter(
        (inc) => inc.ID_usuario === usuarioId.value
      );
    } else if (tipoUsuario.value === "Técnico") {
      incidencias.value = todasLasIncidencias.filter(
        (inc) => inc.ID_tecnico === usuarioId.value
      );
    } else {
      incidencias.value = todasLasIncidencias;
    }

    const incidenciaActualizada = todasLasIncidencias.find(
      (inc) => inc.ID_Incidencia === incidencia.ID_Incidencia
    );

    if (
      incidenciaActualizada &&
      incidenciaSeleccionada.value &&
      incidenciaSeleccionada.value.ID_Incidencia ===
        incidenciaActualizada.ID_Incidencia
    ) {
      incidenciaSeleccionada.value = { ...incidenciaActualizada };
      console.log(
        "Incidencia seleccionada actualizada:",
        incidenciaSeleccionada.value
      );
    }

    alert(`La incidencia ha sido marcada como "${nuevoEstado}"`);
  } catch (error) {
    console.error("Error al cambiar el estado:", error);
    alert("Ha ocurrido un error al cambiar el estado de la incidencia");
  }
};

const cambiarCategoria = async (
  incidencia: Incidencia,
  nuevaCategoria: string
) => {
  try {
    console.log(
      `Intentando cambiar la categoría de la incidencia ${incidencia.ID_Incidencia} a ${nuevaCategoria}`
    );
    const resultado = await cambiarCategoriaIncidencia(
      incidencia.ID_Incidencia,
      nuevaCategoria
    );

    if (resultado && resultado.success !== false) {
      incidencia.categoria = nuevaCategoria;
      console.log("Respuesta del cambio de categoría:", resultado);
    } else {
      alert("No se pudo cambiar la categoría. Intenta de nuevo.");
    }
  } catch (error) {
    console.error("Error al cambiar la categoría:", error);
    alert("Ocurrió un error al cambiar la categoría.");
  }
};
</script>

<style scoped>
.incidencias-container {
  margin: 1.5rem auto;
  max-width: 1250px;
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

/* Panel de filtros */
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

/* Tabla de incidencias */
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

.incidencia-row {
  transition: background-color 0.2s;
}

.incidencia-row:hover {
  background-color: #f8f9fa;
}

.status-badge {
  display: inline-block;
  padding: 0.35rem 0.7rem;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
}

.status-open {
  background-color: #ffe8cc;
  color: #fd7e14;
}

.status-process {
  background-color: #e2f0fd;
  color: #0d6efd;
}

.status-closed {
  background-color: #d1f5e0;
  color: #20c997;
}

.status-liberado {
  background-color: #d1ecf1;
  color: #0c5460;
}

.title-cell {
  max-width: 250px;
}

.incidencia-title {
  font-weight: 600;
  margin-bottom: 0.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.incidencia-id {
  font-size: 0.8rem;
  color: #6c757d;
}

.location-info,
.equipment-info {
  display: flex;
  align-items: center;
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
}

.location-icon,
.equipment-icon {
  margin-right: 0.5rem;
  color: #6c757d;
  width: 16px;
}

.actions-cell {
  white-space: nowrap;
}

.actions-cell .btn {
  padding: 0.3rem 0.5rem;
  border-radius: 6px;
}

/* Estilos para el dropdown */
.dropdown-menu {
  min-width: 10rem;
  padding: 0.5rem 0;
  border-radius: 0.25rem;
  border: 1px solid rgba(0, 0, 0, 0.15);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

.dropdown-item {
  padding: 0.5rem 1.5rem;
  color: #212529;
  text-decoration: none;
  background-color: transparent;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
}

/* Mensaje sin datos */
.no-data-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  text-align: center;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px dashed #ced4da;
}

.no-data-icon {
  font-size: 3.5rem;
  color: #adb5bd;
  margin-bottom: 1rem;
}

.no-data-container h3 {
  color: #495057;
  margin-bottom: 0.5rem;
}

.no-data-container p {
  color: #6c757d;
  max-width: 400px;
  margin-bottom: 1.5rem;
}

/* Modal */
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

.detail-header {
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e9ecef;
}

.detail-title {
  margin: 0.75rem 0 0.5rem 0;
  font-weight: 600;
  color: #333;
}

.detail-description {
  white-space: pre-line;
  line-height: 1.6;
  color: #495057;
  background-color: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  margin-top: 0.5rem;
}

.detail-section {
  margin-bottom: 1.5rem;
}

.detail-section h5 {
  font-size: 1rem;
  font-weight: 600;
  color: #495057;
  margin-bottom: 0.75rem;
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.detail-item {
  display: flex;
  margin-bottom: 0.5rem;
}

.detail-label {
  font-weight: 600;
  color: #6c757d;
  margin-right: 0.5rem;
  min-width: 130px;
}

.detail-value {
  color: #333;
}

.stars-container {
  display: flex;
  align-items: center;
}

.stars-container .fa-star {
  color: #e0e0e0;
  margin-right: 0.2rem;
  font-size: 1.2rem;
}

.stars-container .fa-star.active {
  color: #ffc107;
}

.pending-evaluation {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.pending-evaluation p {
  margin: 0;
  color: #6c757d;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  padding: 1.25rem 1.5rem;
  border-top: 1px solid #e9ecef;
  gap: 0.5rem;
}

/* Estilos para el icono de cog girando */
.fa-spin-pulse {
  animation: fa-spin 2s infinite linear;
}

@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

/* Responsive */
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

  .details-grid {
    grid-template-columns: 1fr;
  }
}

/* Estilos para las categorías */
.categoria-cell {
  min-width: 120px;
}

.categoria-cell .badge {
  font-size: 0.8rem;
  padding: 0.4rem 0.8rem;
}

.categoria-cell .btn {
  font-size: 0.85rem;
  text-transform: capitalize;
}

/* Colores específicos para categorías */
.bg-info,
.btn-info {
  background-color: #17a2b8 !important;
  border-color: #17a2b8 !important;
}

.bg-warning,
.btn-warning {
  background-color: #ffc107 !important;
  border-color: #ffc107 !important;
  color: #212529 !important;
}

.bg-primary,
.btn-primary {
  background-color: #007bff !important;
  border-color: #007bff !important;
}

.bg-success,
.btn-success {
  background-color: #28a745 !important;
  border-color: #28a745 !important;
}

/* Estilos para botón de técnicos mejorado */
.tecnico-btn {
  min-width: 120px;
  max-width: 140px;
  text-align: left;
  font-size: 0.875rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tecnico-btn-content {
  display: flex;
  align-items: center;
  width: 100%;
  overflow: hidden;
}

.tecnico-btn-content .fas {
  font-size: 0.75rem;
  margin-right: 0.5rem;
  flex-shrink: 0;
}

.tecnico-info {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.tecnico-asignado,
.sin-tecnico {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tecnico-nombre {
  font-weight: 500;
  font-size: 0.875rem;
  color: inherit;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sin-tecnico span {
  font-size: 0.875rem;
  color: inherit;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Dropdown de técnicos mejorado */
.dropdown-menu-tecnicos {
  min-width: 350px;
  max-width: 450px;
  padding: 0.5rem 0;
  border: none;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  border-radius: 12px;
  overflow: hidden;
}

.dropdown-menu-tecnicos .dropdown-header {
  padding: 0.75rem 1rem;
  font-weight: 600;
  font-size: 0.85rem;
  color: #495057;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  margin-bottom: 0;
}

.dropdown-menu-tecnicos .dropdown-divider {
  margin: 0.5rem 0;
}

.tecnico-item {
  padding: 0.75rem 1rem;
  border: none;
  background: none;
  transition: all 0.2s ease;
  border-radius: 0;
}

.tecnico-item:hover {
  background-color: #f8f9fa;
  transform: none;
}

.tecnico-item.active {
  background-color: #e3f2fd;
  border-left: 4px solid #2196f3;
}

.tecnico-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
}

.tecnico-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.remove-tecnico .tecnico-avatar {
  background: linear-gradient(135deg, #ff7675 0%, #e17055 100%);
}

.tecnico-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.tecnico-nombre-especialidad {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tecnico-nombre-especialidad strong {
  font-size: 0.9rem;
  color: #2c3e50;
  font-weight: 600;
}

.tecnico-nombre-especialidad .badge {
  font-size: 0.7rem;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
}

.tecnico-stats {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.8rem;
}

.calificacion {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.email {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex: 1;
  min-width: 0;
}

.email small {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.asignado-badge {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.25rem;
}

.asignado-badge small {
  font-size: 0.75rem;
}

/* Estados del botón de técnico */
.tecnico-btn.btn-success {
  background: linear-gradient(135deg, #00b894 0%, #55a3ff 100%);
  border: none;
  color: white;
}

.tecnico-btn.btn-outline-primary {
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  border: none;
  color: white;
}

.tecnico-btn.btn-outline-secondary {
  background: linear-gradient(135deg, #ddd 0%, #bbb 100%);
  border: none;
  color: #6c757d;
}

/* Animaciones */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-menu-tecnicos .tecnico-item {
  animation: fadeInUp 0.2s ease forwards;
}

.dropdown-menu-tecnicos .tecnico-item:nth-child(1) {
  animation-delay: 0s;
}

.dropdown-menu-tecnicos .tecnico-item:nth-child(2) {
  animation-delay: 0.05s;
}

.dropdown-menu-tecnicos .tecnico-item:nth-child(3) {
  animation-delay: 0.1s;
}

.dropdown-menu-tecnicos .tecnico-item:nth-child(4) {
  animation-delay: 0.15s;
}

.dropdown-menu-tecnicos .tecnico-item:nth-child(5) {
  animation-delay: 0.2s;
}
</style>
