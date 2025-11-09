<template>
  <div class="calendario-container">
    <h1 class="page-title">
      <i class="fas fa-calendar-alt me-3 text-primary"></i>
      Calendario de Incidencias
    </h1>

    <div class="filters-container">
      <div class="filter-group">
        <label class="filter-label">Estados:</label>
        <div class="estado-badges">
          <div 
            v-for="estado in estados" 
            :key="estado.value"
            :class="['estado-badge', estadosSeleccionados.includes(estado.value) ? 'active' : 'inactive']"
            @click="toggleFiltroEstado(estado.value)"
          >
            <i :class="[estado.icon, 'me-1']"></i>
            <span>{{ estado.label }}</span>
          </div>
        </div>
      </div>
      
      <div class="filter-group" v-if="tipoUsuario === 'Administrativo'">
        <label class="filter-label">Técnico:</label>
        <select class="form-select form-select-sm custom-select" v-model="tecnicoSeleccionado">
          <option value="todos">Todos los técnicos</option>
          <option v-for="tecnico in tecnicos" :key="tecnico.ID_tecnico" :value="tecnico.ID_tecnico">
            {{ tecnico.Nombre }}
          </option>
        </select>
      </div>
    </div>

    <div class="calendar-navigation">
      <button class="btn btn-light nav-btn" @click="irAlMesAnterior">
        <i class="fas fa-chevron-left"></i>
      </button>
      <h2 class="current-date">{{ obtenerTituloFecha }}</h2>
      <button class="btn btn-light nav-btn" @click="irAlMesSiguiente">
        <i class="fas fa-chevron-right"></i>
      </button>
      <button class="btn btn-primary today-btn" @click="irAHoy">
        <i class="fas fa-calendar-day me-1"></i> Hoy
      </button>
    </div>

    <div class="calendar-view month-view">
      <div class="calendar-header">
        <div v-for="dia in diasSemana" :key="dia" class="calendar-weekday">
          {{ dia }}
        </div>
      </div>
      
      <div class="calendar-body">
        <div 
          v-for="(dia, index) in diasDelMes" 
          :key="index" 
          class="calendar-day"
          :class="{ 'other-month': !dia.esDelMesActual, 'today': dia.esHoy }"
          @click="mostrarTodasIncidencias(dia.fecha)"
        >
          <div class="day-header">
            <span class="day-number" :class="{ 'today-circle': dia.esHoy }">{{ dia.fecha.getDate() }}</span>
            <span v-if="filtrarIncidenciasPorFecha(dia.fecha).length > 0" class="badge-count">
              {{ filtrarIncidenciasPorFecha(dia.fecha).length }}
            </span>
          </div>
          
          <div class="day-events" @click.stop>
            <div 
              v-for="(incidencia, idx) in filtrarIncidenciasPorFecha(dia.fecha).slice(0, 2)" 
              :key="incidencia.ID_Incidencia"
              class="event-pill"
              :class="getEstadoClass(incidencia)"
              @click.stop="verDetalles(incidencia)"
            >
              <div class="event-title">{{ incidencia.Titulo }}</div>
            </div>
            <div 
              v-if="filtrarIncidenciasPorFecha(dia.fecha).length > 2" 
              class="more-events" 
              @click.stop="mostrarTodasIncidencias(dia.fecha)"
            >
              +{{ filtrarIncidenciasPorFecha(dia.fecha).length - 2 }} más
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="modalVisible" class="modal-overlay" @click="cerrarModal">
      <div class="modal-container" @click.stop>
        <div class="modal-header">
          <h3><i class="fas fa-info-circle text-primary me-2"></i>Detalles de Incidencia</h3>
          <button class="close-button" @click="cerrarModal">&times;</button>
        </div>
        <div class="modal-content" v-if="incidenciaSeleccionada">
          <div class="detail-header">
            <span class="status-badge" :class="getStatusClass(incidenciaSeleccionada.Estado || (incidenciaSeleccionada.Fecha_finalizacion ? 'Completada' : 'Pendiente'))">
              {{ incidenciaSeleccionada.Estado || (incidenciaSeleccionada.Fecha_finalizacion ? 'Completada' : 'Pendiente') }}
            </span>
            <h4 class="detail-title">{{ incidenciaSeleccionada.Titulo }}</h4>
            <div class="detail-meta">
              <span class="detail-id">ID: {{ incidenciaSeleccionada.ID_Incidencia }}</span>
              <span class="detail-date">
                <i class="fas fa-calendar-alt me-1"></i>
                {{ formatDate(incidenciaSeleccionada.Fecha_inicio) }}
              </span>
            </div>
          </div>
          
          <div class="detail-section">
            <h5><i class="fas fa-align-left me-2"></i>Descripción</h5>
            <p class="detail-description">{{ incidenciaSeleccionada.Descripcion || "Sin descripción" }}</p>
          </div>
          
          <div class="details-grid">
            <div class="detail-section">
              <h5><i class="fas fa-calendar-alt me-2"></i>Fechas</h5>
              <div class="detail-item">
                <span class="detail-label">Fecha de apertura:</span>
                <span class="detail-value">{{ formatDate(incidenciaSeleccionada.Fecha_inicio) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Hora de apertura:</span>
                <span class="detail-value">{{ formatoHora(new Date(incidenciaSeleccionada.Fecha_inicio)) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Fecha de cierre:</span>
                <span class="detail-value">{{ incidenciaSeleccionada.Fecha_finalizacion ? formatDate(incidenciaSeleccionada.Fecha_finalizacion) : 'Pendiente' }}</span>
              </div>
            </div>
            
            <div class="detail-section">
              <h5><i class="fas fa-map-marker-alt me-2"></i>Ubicación</h5>
              <div class="detail-item">
                <span class="detail-label">Aula:</span>
                <span class="detail-value">{{ incidenciaSeleccionada.ID_aula }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Equipo:</span>
                <span class="detail-value">{{ incidenciaSeleccionada.ID_Computadora || incidenciaSeleccionada.ID_Proyector || incidenciaSeleccionada.ID_Impresora || 'No especificado' }}</span>
              </div>
            </div>
          </div>
          
          <div v-if="esTecnico && !incidenciaSeleccionada.Fecha_finalizacion" class="actions-container">
            <h5><i class="fas fa-tools me-2"></i>Gestión de la incidencia</h5>
            <div class="d-flex gap-2 mt-3">
              <button 
                class="btn action-btn pendiente-btn" 
                :class="{ active: incidenciaSeleccionada.Estado === 'Pendiente' }"
                @click="cambiarEstado(incidenciaSeleccionada, 'Pendiente')"
              >
                <i class="fas fa-hourglass-start me-1"></i> Pendiente
              </button>
              <button 
                class="btn action-btn proceso-btn" 
                :class="{ active: incidenciaSeleccionada.Estado === 'En Proceso' }"
                @click="cambiarEstado(incidenciaSeleccionada, 'En Proceso')"
              >
                <i class="fas fa-cog me-1 fa-spin-pulse"></i> En Proceso
              </button>
              <button 
                class="btn action-btn completada-btn" 
                @click="cambiarEstado(incidenciaSeleccionada, 'Completada')"
              >
                <i class="fas fa-check-circle me-1"></i> Completar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal para mostrar todas las incidencias de un día -->
    <div v-if="modalTodasIncidenciasVisible" class="modal-overlay" @click="cerrarModalTodasIncidencias">
      <div class="modal-container modal-lista" @click.stop>
        <div class="modal-header">
          <h3>
            <i class="fas fa-calendar-day text-primary me-2"></i>
            Incidencias del {{ formatDiaCorto(fechaSeleccionada) }}
          </h3>
          <button class="close-button" @click="cerrarModalTodasIncidencias">&times;</button>
        </div>
        <div class="modal-content">
          <!-- Mostrar mensaje cuando no hay incidencias -->
          <div v-if="incidenciasDiaSeleccionado.length === 0" class="no-incidencias">
            <i class="fas fa-calendar-times"></i>
            <p>No hay incidencias registradas para este día</p>
            <button class="btn btn-sm btn-outline-primary mt-3" @click="cerrarModalTodasIncidencias">
              Volver al calendario
            </button>
          </div>
          
          <!-- Lista de incidencias -->
          <div v-else class="lista-incidencias">
            <div 
              v-for="incidencia in incidenciasDiaSeleccionado" 
              :key="incidencia.ID_Incidencia"
              class="incidencia-item"
              :class="getEstadoClass(incidencia)"
              @click="verDetalles(incidencia)"
            >
              <div class="incidencia-hora">{{ formatoHora(new Date(incidencia.Fecha_inicio)) }}</div>
              <div class="incidencia-info">
                <div class="incidencia-titulo">{{ incidencia.Titulo }}</div>
                <div class="incidencia-ubicacion">
                  <i class="fas fa-map-marker-alt me-1"></i> Aula: {{ incidencia.ID_aula }}
                </div>
              </div>
              <div class="incidencia-estado">
                <span class="status-badge-small" :class="getStatusClass(incidencia.Estado || (incidencia.Fecha_finalizacion ? 'Completada' : 'Pendiente'))">
                  {{ incidencia.Estado || (incidencia.Fecha_finalizacion ? 'Completada' : 'Pendiente') }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, addDays, subDays, startOfWeek, endOfWeek, isSameDay, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { getIncidencias } from '@/api/incidenciaApi';
import { cambiarEstadoIncidencia } from '@/api/incidenciaApi';
import { getTecnicos } from '@/api/tecnicoApi';
import { getAuth } from 'firebase/auth';
import { getUsuarios } from '@/api/usuarioApi';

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
  ID_Computadora?: number;
  ID_Proyector?: number;
  ID_Impresora?: number;
}

interface Tecnico {
  ID_tecnico: number;
  Nombre: string;
}

const incidencias = ref<Incidencia[]>([]);
const fechaActual = ref(new Date());
const vistaActual = ref('month');
const estadosSeleccionados = ref(['Pendiente', 'En Proceso', 'Completada']);
const tecnicoSeleccionado = ref('todos');
const tecnicos = ref<Tecnico[]>([]);
const modalVisible = ref(false);
const incidenciaSeleccionada = ref<Incidencia | null>(null);
const tipoUsuario = ref('');
const esTecnico = ref(false);
const usuarioId = ref<number | null>(null);

const modalTodasIncidenciasVisible = ref(false);
const fechaSeleccionada = ref(new Date());
const incidenciasDiaSeleccionado = ref<Incidencia[]>([]);

const estados = [
  { value: 'Pendiente', label: 'Pendientes', icon: 'fas fa-exclamation-circle', color: '#fd7e14', active: true },
  { value: 'En Proceso', label: 'En Proceso', icon: 'fas fa-cog', color: '#0d6efd', active: true },
  { value: 'Completada', label: 'Completadas', icon: 'fas fa-check-circle', color: '#20c997', active: true }
];

const diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

onMounted(async () => {
  try {
    await cargarDatosUsuario();
    await cargarIncidencias();
    await cargarTecnicos();
  } catch (error) {
    console.error('Error al cargar los datos:', error);
  }
});

const cargarDatosUsuario = async () => {
  const auth = getAuth();
  const user = auth.currentUser;

  if (user) {
    const usuarios = await getUsuarios();

    const usuarioActual = usuarios.find((u: any) => u.Email === user.email);

    if (usuarioActual) {
      usuarioId.value = usuarioActual.ID_usuario;
      tipoUsuario.value = usuarioActual.TipoUsuario;
      esTecnico.value = usuarioActual.TipoUsuario === 'Técnico';
      console.log('Usuario autenticado:', tipoUsuario.value, esTecnico.value ? '(Técnico)' : '');
    } else {
      throw new Error('El usuario autenticado no está registrado en el sistema.');
    }
  } else {
    console.error('No hay un usuario autenticado.');
  }
};

const cargarIncidencias = async () => {
  try {
    const todasLasIncidencias = await getIncidencias();
    incidencias.value = todasLasIncidencias;
    console.log('Incidencias cargadas:', incidencias.value.length);
    
    incidencias.value = incidencias.value.map(inc => {
      if (inc.Fecha_inicio && typeof inc.Fecha_inicio === 'string') {
        if (!inc.Fecha_inicio.includes('T')) {
          inc.Fecha_inicio = `${inc.Fecha_inicio}T00:00:00.000Z`;
        }
      }
      return inc;
    });
  } catch (error) {
    console.error('Error al cargar incidencias:', error);
  }
};

const cargarTecnicos = async () => {
  if (tipoUsuario.value === 'Administrativo') {
    try {
      const listaTecnicos = await getTecnicos();
      tecnicos.value = listaTecnicos;
    } catch (error) {
      console.error('Error al cargar técnicos:', error);
    }
  }
};

const irAlMesAnterior = () => {
  fechaActual.value = subMonths(fechaActual.value, 1);
};

const irAlMesSiguiente = () => {
  fechaActual.value = addMonths(fechaActual.value, 1);
};

const irAHoy = () => {
  fechaActual.value = new Date();
};

const toggleFiltroEstado = (estado: string) => {
  if (estadosSeleccionados.value.includes(estado)) {
    estadosSeleccionados.value = estadosSeleccionados.value.filter(e => e !== estado);
  } else {
    estadosSeleccionados.value.push(estado);
  }
};

const diasDelMes = computed(() => {
  const inicioMes = startOfMonth(fechaActual.value);
  const finMes = endOfMonth(fechaActual.value);
  
  const inicioCalendario = startOfWeek(inicioMes, { weekStartsOn: 1 }); 
  const finCalendario = endOfWeek(finMes, { weekStartsOn: 1 });
  
  const diasIntervalo = eachDayOfInterval({ start: inicioCalendario, end: finCalendario });
  
  return diasIntervalo.map(fecha => {
    const esDelMesActual = fecha.getMonth() === fechaActual.value.getMonth();
    const esHoy = isSameDay(fecha, new Date());
    
    return {
      fecha,
      esDelMesActual,
      esHoy
    };
  });
});

const obtenerTituloFecha = computed(() => {
  return format(fechaActual.value, 'MMMM yyyy', { locale: es });
});

const filtrarIncidenciasPorFecha = (fecha: Date) => {
  return incidencias.value.filter(incidencia => {
    try {
      const estado = incidencia.Estado || (incidencia.Fecha_finalizacion ? 'Completada' : 'Pendiente');
      if (!estadosSeleccionados.value.includes(estado)) {
        return false;
      }
      
      if (tecnicoSeleccionado.value !== 'todos' && incidencia.ID_tecnico !== parseInt(tecnicoSeleccionado.value as string)) {
        return false;
      }
      
      const fechaIncidencia = new Date(incidencia.Fecha_inicio);
      const coincide = fechaIncidencia.getDate() === fecha.getDate() && 
             fechaIncidencia.getMonth() === fecha.getMonth() && 
             fechaIncidencia.getFullYear() === fecha.getFullYear();
             
      return coincide;
    } catch (error) {
      console.error("Error al filtrar incidencia por fecha:", error, incidencia);
      return false;
    }
  });
};

const formatDate = (dateString: string) => {
  if (!dateString) return '-';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return '-';
    }
    return format(date, 'dd MMM yyyy', { locale: es });
  } catch (error) {
    console.error("Error al formatear fecha:", error, dateString);
    return '-';
  }
};

const formatoDiaCorto = (fecha: Date) => {
  return format(fecha, 'EEE', { locale: es });
};

const formatoHora = (fecha: Date) => {
  if (isNaN(fecha.getTime())) {
    return '00:00';
  }
  return format(fecha, 'HH:mm', { locale: es });
};

const formatDiaCorto = (fecha: Date) => {
  return format(fecha, 'd MMM yyyy', { locale: es });
};

const getEstadoClass = (incidencia: Incidencia) => {
  const estado = incidencia.Estado || (incidencia.Fecha_finalizacion ? 'Completada' : 'Pendiente');
  return {
    'event-pendiente': estado === 'Pendiente',
    'event-proceso': estado === 'En Proceso',
    'event-completada': estado === 'Completada'
  };
};

const getStatusClass = (estado: string) => {
  switch (estado) {
    case 'Pendiente':
      return 'status-open';
    case 'En Proceso':
      return 'status-process';
    case 'Completada':
    case 'Cerrada':
      return 'status-closed';
    default:
      return 'status-open';
  }
};

const verDetalles = (incidencia: Incidencia) => {
  incidenciaSeleccionada.value = incidencia;
  modalVisible.value = true;
  modalTodasIncidenciasVisible.value = false;
};

const cerrarModal = () => {
  modalVisible.value = false;
};

const mostrarTodasIncidencias = (fecha: Date) => {
  fechaSeleccionada.value = fecha;
  incidenciasDiaSeleccionado.value = filtrarIncidenciasPorFecha(fecha);
  modalTodasIncidenciasVisible.value = true;
  
  modalVisible.value = false;
};

const cerrarModalTodasIncidencias = () => {
  modalTodasIncidenciasVisible.value = false;
};

const cambiarEstado = async (incidencia: Incidencia, nuevoEstado: string) => {
  try {
    await cambiarEstadoIncidencia(incidencia.ID_Incidencia, nuevoEstado, usuarioId.value || undefined);
    
    incidencia.Estado = nuevoEstado;
    
    if (nuevoEstado === 'Completada') {
      incidencia.Fecha_finalizacion = new Date().toISOString();
    } else if (nuevoEstado !== 'Completada' && incidencia.Fecha_finalizacion) {
      incidencia.Fecha_finalizacion = '';
    }
    
    await cargarIncidencias();
    
    alert(`La incidencia ha sido marcada como "${nuevoEstado}"`);
  } catch (error) {
    console.error("Error al cambiar el estado:", error);
    alert("Ha ocurrido un error al cambiar el estado de la incidencia");
  }
};
</script>

<style scoped>
.calendario-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.page-title {
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin-bottom: 1.5rem;
  text-align: center;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 1rem;
}

/* Filtros mejorados */
.filters-container {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 2rem;
  background: linear-gradient(to right, #f8f9fa, #e9ecef);
  padding: 1.25rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.04);
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.filter-label {
  font-weight: 600;
  color: #495057;
  margin: 0;
  min-width: 60px;
}

.estado-badges {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.estado-badge {
  display: flex;
  align-items: center;
  padding: 0.35rem 0.8rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.estado-badge.active {
  transform: translateY(-2px);
}

.estado-badge.inactive {
  opacity: 0.5;
  background-color: #f8f9fa !important;
  color: #6c757d !important;
}

.estado-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.estado-badge:nth-child(1) {
  background-color: #fff3cd;
  color: #856404;
  border-color: #ffeeba;
}

.estado-badge:nth-child(2) {
  background-color: #cce5ff;
  color: #004085;
  border-color: #b8daff;
}

.estado-badge:nth-child(3) {
  background-color: #d4edda;
  color: #155724;
  border-color: #c3e6cb;
}

.custom-select {
  border-radius: 20px;
  padding: 0.375rem 2rem 0.375rem 1rem;
  border: 1px solid #ced4da;
  background-position: right 0.5rem center;
}

/* Navegación del calendario mejorada */
.calendar-navigation {
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  background: linear-gradient(to right, #f0f7ff, #e6f2ff);
  padding: 1.25rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.04);
}

.nav-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 0.9rem;
  transition: all 0.2s;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.nav-btn:hover {
  background-color: #e9ecef;
  transform: translateY(-2px);
}

.today-btn {
  padding: 0.5rem 1.2rem;
  border-radius: 20px;
  font-weight: 600;
  box-shadow: 0 4px 6px rgba(13, 110, 253, 0.25);
  margin-left: 1rem;
  transition: all 0.2s;
}

.today-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 10px rgba(13, 110, 253, 0.3);
}

.current-date {
  margin: 0 1.5rem;
  font-size: 1.8rem;
  font-weight: 700;
  flex-grow: 1;
  text-align: center;
  text-transform: capitalize;
  color: #0d6efd;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

/* Vista de mes mejorada */
.calendar-view {
  border: none;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.month-view .calendar-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: linear-gradient(to right, #4a6fdc, #6979f8);
}

.calendar-weekday {
  padding: 1rem 0.75rem;
  text-align: center;
  font-weight: 600;
  color: white;
  letter-spacing: 1px;
}

.month-view .calendar-body {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  grid-auto-rows: minmax(90px, 1fr); /* Establecer altura fija */
  background-color: #fff;
}

.calendar-day {
  border-right: 1px solid #e9ecef;
  border-bottom: 1px solid #e9ecef;
  padding: 0.75rem;
  position: relative;
  transition: all 0.2s;
  height: 90px; /* Altura fija */
  overflow: hidden; /* Ocultar contenido que exceda */
  cursor: pointer; /* Indicar que es clickeable */
}

.calendar-day:hover {
  background-color: #f0f7ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
}

.calendar-day:nth-child(7n) {
  border-right: none;
}

.other-month {
  background-color: #f8f9fa;
  opacity: 0.7;
}

.today {
  background-color: #e8f4ff;
  box-shadow: inset 0 0 0 2px #0d6efd;
}

.day-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.day-number {
  width: 28px;
  height: 28px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  font-weight: 600;
  color: #495057;
  transition: all 0.2s;
}

.badge-count {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #0d6efd;
  color: white;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  font-size: 0.7rem;
  font-weight: bold;
}

.today-circle {
  background-color: #0d6efd;
  color: white !important;
  box-shadow: 0 4px 8px rgba(13, 110, 253, 0.4);
}

.day-events {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  max-height: calc(100% - 35px);
  overflow-y: hidden; /* Ocultar scroll */
}

/* Estilos mejorados para los eventos */
.event-pill {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.event-title {
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.event-pill:hover {
  transform: translateY(-2px);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1);
}

.event-pendiente {
  background-color: #fff3cd;
  color: #856404;
  border-left: 3px solid #ffc107;
}

.event-proceso {
  background-color: #cce5ff;
  color: #004085;
  border-left: 3px solid #007bff;
}

.event-completada {
  background-color: #d1e7dd;
  color: #0f5132;
  border-left: 3px solid #198754;
}

.more-events {
  font-size: 0.7rem;
  color: #6c757d;
  text-align: center;
  padding: 0.1rem 0.3rem;
  background-color: #f8f9fa;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 0.2rem;
}

.more-events:hover {
  background-color: #e9ecef;
  color: #0d6efd;
}

/* Modal de detalles mejorado */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.modal-container {
  width: 90%;
  max-width: 700px;
  max-height: 90vh;
  background-color: white;
  border-radius: 15px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: modal-appear 0.3s ease-out;
}

.modal-lista {
  max-width: 600px;
}

.modal-lista .modal-header {
  background: linear-gradient(to right, #4a6fdc, #6979f8);
}

.modal-lista .modal-header h3 {
  color: white;
}

.modal-lista .close-button {
  color: white;
}

@keyframes modal-appear {
  from {
    opacity: 0;
    transform: translateY(30px);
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
  padding: 1.5rem;
  border-bottom: 1px solid #e9ecef;
  background-color: #f8f9fa;
}

.modal-header h3 {
  margin: 0;
  font-weight: 700;
  color: #333;
  font-size: 1.5rem;
}

.close-button {
  background: none;
  border: none;
  font-size: 2rem;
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

/* Lista de incidencias en modal */
.lista-incidencias {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 60vh;
  overflow-y: auto;
}

.incidencia-item {
  display: flex;
  gap: 1rem;
  padding: 0.75rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: all 0.2s;
}

.incidencia-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.incidencia-hora {
  font-weight: bold;
  min-width: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}

.incidencia-info {
  flex-grow: 1;
}

.incidencia-titulo {
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.incidencia-ubicacion {
  font-size: 0.85rem;
  color: #6c757d;
}

.incidencia-estado {
  display: flex;
  align-items: center;
}

.status-badge-small {
  display: inline-block;
  padding: 0.25rem 0.6rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
}

/* Estado de incidencia */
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

.status-badge {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Mensaje cuando no hay incidencias */
.no-incidencias {
  text-align: center;
  padding: 2rem;
  color: #6c757d;
  font-style: italic;
}

.no-incidencias i {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  display: block;
  color: #dee2e6;
}

/* Detalles de la incidencia */
.detail-header {
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e9ecef;
}

.detail-title {
  margin: 0.75rem 0 0.5rem 0;
  font-weight: 700;
  color: #333;
  font-size: 1.5rem;
}

.detail-meta {
  display: flex;
  gap: 1rem;
  color: #6c757d;
  font-size: 0.9rem;
}

.detail-description {
  white-space: pre-line;
  line-height: 1.6;
  color: #495057;
  background-color: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
}

.detail-section {
  margin-bottom: 1.5rem;
}

.detail-section h5 {
  font-size: 1.1rem;
  font-weight: 700;
  color: #495057;
  margin-bottom: 0.75rem;
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
  background-color: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.detail-item {
  display: flex;
  margin-bottom: 0.75rem;
  align-items: center;
}

.detail-label {
  font-weight: 600;
  color: #6c757d;
  margin-right: 0.5rem;
  min-width: 140px;
}

.detail-value {
  color: #333;
  font-weight: 500;
}

.actions-container {
  margin-top: 2rem;
  padding: 1.5rem;
  border-top: 1px solid #e9ecef;
  background-color: #f8f9fa;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

/* Estilos para los botones de acción */
.action-btn {
  padding: 0.6rem 1.25rem;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.2s;
  border: none;
  color: #fff;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.action-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.pendiente-btn {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.pendiente-btn.active {
  background-color: #dc3545;
  color: white;
  border-color: #dc3545;
}

.proceso-btn {
  background-color: #cce5ff;
  color: #004085;
  border: 1px solid #b8daff;
}

.proceso-btn.active {
  background-color: #0d6efd;
  color: white;
  border-color: #0d6efd;
}

.completada-btn {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.completada-btn.active, .completada-btn:hover {
  background-color: #28a745;
  color: white;
  border-color: #28a745;
}

/* Estilos responsivos */
@media (max-width: 768px) {
  .calendario-container {
    padding: 1rem;
  }
  
  .page-title {
    font-size: 24px;
  }
  
  .filters-container {
    flex-direction: column;
    gap: 1rem;
  }
  
  .calendar-navigation {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .current-date {
    font-size: 1.4rem;
    margin: 0.5rem 0;
    width: 100%;
    order: -1;
  }
  
  .nav-btn, .today-btn {
    width: 45%;
    flex: 1;
  }
  
  .details-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .calendar-weekday {
    padding: 0.5rem 0.25rem;
    font-size: 0.8rem;
  }
  
  .day-number {
    width: 25px;
    height: 25px;
    font-size: 0.85rem;
  }
  
  .calendar-day {
    height: 80px;
  }
}

/* Animaciones adicionales */
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.fa-spin-pulse {
  animation: fa-spin 2s infinite linear;
}
</style>