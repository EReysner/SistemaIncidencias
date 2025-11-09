<template>
  <div class="container">
    <label for="filtroEdificio" class="filter-label"
      >Filtrar por Edificio:</label
    >
    <select
      v-model="edificioSeleccionado"
      @change="cargarEquipos"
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

    <div class="section">
      <div class="section-header">
        <h2>Computadoras</h2>
        <button @click="abrirFormulario('Computadora')" class="add-button">
          Añadir Computadora
        </button>
      </div>
      <EquipoComponent
        :equipos="computadoras"
        @editarComponentes="(equipo: any) => editarComponentes(equipo, 'Computadora')"
        @eliminarEquipo="(equipo: any) => eliminarEquipo(equipo, 'Computadora')"
      />
    </div>

    <div class="section">
      <div class="section-header">
        <h2>Proyectores</h2>
        <button @click="abrirFormulario('Proyector')" class="add-button">
          Añadir Proyector
        </button>
      </div>
      <EquipoComponent
        :equipos="proyectores"
        @editarComponentes="(equipo: any) => editarComponentes(equipo, 'Proyector')"
        @eliminarEquipo="(equipo: any) => eliminarEquipo(equipo, 'Proyector')"
      />
    </div>

    <div class="section">
      <div class="section-header">
        <h2>Impresoras</h2>
        <button @click="abrirFormulario('Impresora')" class="add-button">
          Añadir Impresora
        </button>
      </div>
      <EquipoComponent
        :equipos="impresoras"
        @editarComponentes="(equipo: any) => editarComponentes(equipo, 'Impresora')"
        @eliminarEquipo="(equipo: any) => eliminarEquipo(equipo, 'Impresora')"
      />
    </div>

    <DetalleModal
      v-if="modalComponenteVisible"
      :tipo="tipoComponenteSeleccionado"
      :id="componenteSeleccionado?.id"
      @cerrar="cerrarModalComponente"
    />

    <div v-if="isModalOpen" class="modal">
      <div class="modal-content">
        <h3>
          {{
            formData.Nombre ? `Editar ${equipoTipo}` : `Añadir ${equipoTipo}`
          }}
        </h3>
        <form @submit.prevent="guardarEquipo">
          <div v-if="equipoTipo === 'Computadora'" class="form-grid">
            <div class="form-group">
              <label for="nombre">Nombre</label>
              <input
                type="text"
                id="nombre"
                v-model="formData.Nombre"
                required
              />
            </div>
            <div class="form-group">
              <label for="descripcion">Descripción</label>
              <textarea
                id="descripcion"
                v-model="formData.Descripcion"
                required
              ></textarea>
            </div>
            <div class="form-group">
              <label for="edificio">Edificio</label>
              <select id="edificio" v-model="formData.Edificio" required>
                <option value="" disabled>Seleccione un edificio</option>
                <option
                  v-for="edificio in edificios"
                  :key="edificio.ID_edificio"
                  :value="edificio.ID_edificio"
                >
                  {{ edificio.nombre }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="aula">Aula</label>
              <select id="aula" v-model="formData.Aula" required>
                <option value="" disabled>Seleccione un aula</option>
                <option
                  v-for="aula in aulas"
                  :key="aula.ID_aula"
                  :value="aula.ID_aula"
                >
                  {{ aula.nombre }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="sistema_operativo">Sistema Operativo</label>
              <select
                id="sistema_operativo"
                v-model="formData.SistemaOperativo"
                required
              >
                <option value="" disabled>
                  Seleccione un sistema operativo
                </option>
                <option value="Windows 7">Windows 7</option>
                <option value="Windows 8">Windows 8</option>
                <option value="Windows 10">Windows 10</option>
                <option value="Windows 11">Windows 11</option>
                <option value="Ubuntu">Ubuntu</option>
                <option value="macOS">macOS</option>
              </select>
            </div>
            <div class="form-group">
              <label for="almacenamiento">Almacenamiento</label>
              <select
                id="almacenamiento"
                v-model="formData.AlmacenamientoPrehecho"
                required
              >
                <option value="" disabled>Seleccione un almacenamiento</option>
                <option
                  v-for="(
                    opcion, idx
                  ) in formData._opcionesAlmacenamientoEdit ||
                  opcionesAlmacenamiento"
                  :key="idx"
                  :value="idx"
                >
                  {{ opcion.texto }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="cpu">CPU</label>
              <select id="cpu" v-model="formData.CPUPrehecho" required>
                <option value="" disabled>Seleccione un CPU</option>
                <option
                  v-for="(opcion, idx) in formData._opcionesCPUEdit ||
                  opcionesCPU"
                  :key="idx"
                  :value="idx"
                >
                  {{ opcion.texto }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="ram">RAM</label>
              <select id="ram" v-model="formData.RAMPrehecho" required>
                <option value="" disabled>Seleccione una RAM</option>
                <option
                  v-for="(opcion, idx) in formData._opcionesRAMEdit ||
                  opcionesRAM"
                  :key="idx"
                  :value="idx"
                >
                  {{ opcion.texto }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="gpu">GPU</label>
              <select id="gpu" v-model="formData.GPUPrehecho" required>
                <option value="" disabled>Seleccione una GPU</option>
                <option
                  v-for="(opcion, idx) in formData._opcionesGPUEdit ||
                  opcionesGPU"
                  :key="idx"
                  :value="idx"
                >
                  {{ opcion.texto }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="fuente_poder_prehecho">Fuente de Poder</label>
              <select
                id="fuente_poder_prehecho"
                v-model="formData.FuentePoderPrehecho"
                required
              >
                <option value="" disabled>
                  Seleccione una fuente de poder
                </option>
                <option
                  v-for="(opcion, idx) in formData._opcionesFuentePoderEdit ||
                  opcionesFuentePoder"
                  :key="idx"
                  :value="idx"
                >
                  {{ opcion.texto }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="placa_madre_prehecho">Placa Madre</label>
              <select
                id="placa_madre_prehecho"
                v-model="formData.PlacaMadrePrehecho"
                required
              >
                <option value="" disabled>Seleccione una placa madre</option>
                <option
                  v-for="(opcion, idx) in formData._opcionesPlacaMadreEdit ||
                  opcionesPlacaMadre"
                  :key="idx"
                  :value="idx"
                >
                  {{ opcion.texto }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="estado">Estado</label>
              <select id="estado" v-model="formData.Estado" required>
                <option value="operativo">Operativo</option>
                <option value="en mantenimiento">En mantenimiento</option>
                <option value="fuera de servicio">Fuera de servicio</option>
              </select>
            </div>
            <div class="form-group">
              <label for="fecha_instalacion">Fecha de Instalación</label>
              <input
                type="date"
                id="fecha_instalacion"
                v-model="formData.Fecha_instalacion"
                required
              />
            </div>
            <div class="form-group">
              <label for="fecha_ultimo_mantenimiento"
                >Fecha Último Mantenimiento</label
              >
              <input
                type="date"
                id="fecha_ultimo_mantenimiento"
                v-model="formData.Fecha_ultimo_mantenimiento"
                required
              />
            </div>
          </div>

          <div v-if="equipoTipo === 'Proyector'" class="form-grid">
            <div class="form-group">
              <label for="nombre">Nombre</label>
              <input
                type="text"
                id="nombre"
                v-model="formData.Nombre"
                required
              />
            </div>
            <div class="form-group">
              <label for="descripcion">Descripción</label>
              <textarea
                id="descripcion"
                v-model="formData.Descripcion"
                required
              ></textarea>
            </div>
            <div class="form-group">
              <label for="vida_util_lente">Vida Útil de la Lente (horas)</label>
              <input
                type="number"
                id="vida_util_lente"
                v-model="formData.Vida_util_lente"
              />
            </div>
            <div class="form-group">
              <label for="tipo_puerto">Tipo de Puerto</label>
              <input
                type="text"
                id="tipo_puerto"
                v-model="formData.Tipo_puerto"
              />
            </div>
            <div class="form-group">
              <label for="lumens">Lumens</label>
              <input
                type="number"
                id="lumens"
                v-model="formData.Lumens"
                required
              />
            </div>
            <div class="form-group">
              <label for="marca">Marca</label>
              <input type="text" id="marca" v-model="formData.Marca" />
            </div>
            <div class="form-group">
              <label for="modelo">Modelo</label>
              <input type="text" id="modelo" v-model="formData.Modelo" />
            </div>
            <div class="form-group">
              <label for="estado">Estado</label>
              <select id="estado" v-model="formData.Estado" required>
                <option value="operativo">Operativo</option>
                <option value="en mantenimiento">En mantenimiento</option>
                <option value="fuera de servicio">Fuera de servicio</option>
              </select>
            </div>
            <div class="form-group">
              <label for="fecha_instalacion">Fecha de Instalación</label>
              <input
                type="date"
                id="fecha_instalacion"
                v-model="formData.Fecha_instalacion"
                required
              />
            </div>
            <div class="form-group">
              <label for="fecha_ultimo_mantenimiento"
                >Fecha Último Mantenimiento</label
              >
              <input
                type="date"
                id="fecha_ultimo_mantenimiento"
                v-model="formData.Fecha_ultimo_mantenimiento"
                required
              />
            </div>
            <div class="form-group">
              <label for="edificio">Edificio</label>
              <select id="edificio" v-model="formData.Edificio" required>
                <option value="" disabled>Seleccione un edificio</option>
                <option
                  v-for="edificio in edificios"
                  :key="edificio.ID_edificio"
                  :value="edificio.ID_edificio"
                >
                  {{ edificio.nombre }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="aula">Aula</label>
              <select id="aula" v-model="formData.Aula" required>
                <option value="" disabled>Seleccione un aula</option>
                <option
                  v-for="aula in aulas"
                  :key="aula.ID_aula"
                  :value="aula.ID_aula"
                >
                  {{ aula.nombre }}
                </option>
              </select>
            </div>
          </div>

          <div v-if="equipoTipo === 'Impresora'" class="form-grid">
            <div class="form-group">
              <label for="nombre">Nombre</label>
              <input
                type="text"
                id="nombre"
                v-model="formData.Nombre"
                required
              />
            </div>
            <div class="form-group">
              <label for="descripcion">Descripción</label>
              <textarea
                id="descripcion"
                v-model="formData.Descripcion"
                required
              ></textarea>
            </div>
            <div class="form-group">
              <label for="marca">Marca</label>
              <input type="text" id="marca" v-model="formData.Marca" />
            </div>
            <div class="form-group">
              <label for="modelo">Modelo</label>
              <input type="text" id="modelo" v-model="formData.Modelo" />
            </div>
            <div class="form-group">
              <label for="estado">Estado</label>
              <select id="estado" v-model="formData.Estado" required>
                <option value="operativo">Operativo</option>
                <option value="en mantenimiento">En mantenimiento</option>
                <option value="fuera de servicio">Fuera de servicio</option>
              </select>
            </div>
            <div class="form-group">
              <label for="fecha_instalacion">Fecha de Instalación</label>
              <input
                type="date"
                id="fecha_instalacion"
                v-model="formData.Fecha_instalacion"
                required
              />
            </div>
            <div class="form-group">
              <label for="fecha_ultimo_mantenimiento"
                >Fecha Último Mantenimiento</label
              >
              <input
                type="date"
                id="fecha_ultimo_mantenimiento"
                v-model="formData.Fecha_ultimo_mantenimiento"
                required
              />
            </div>
            <div class="form-group">
              <label for="edificio">Edificio</label>
              <select id="edificio" v-model="formData.Edificio" required>
                <option value="" disabled>Seleccione un edificio</option>
                <option
                  v-for="edificio in edificios"
                  :key="edificio.ID_edificio"
                  :value="edificio.ID_edificio"
                >
                  {{ edificio.nombre }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="aula">Aula</label>
              <select id="aula" v-model="formData.Aula" required>
                <option value="" disabled>Seleccione un aula</option>
                <option
                  v-for="aula in aulas"
                  :key="aula.ID_aula"
                  :value="aula.ID_aula"
                >
                  {{ aula.nombre }}
                </option>
              </select>
            </div>
          </div>

          <button type="submit" class="save-button">Guardar</button>
          <button type="button" class="cancel-button" @click="cerrarModal">
            Cancelar
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import EquipoComponent from "@/components/EquipoComponent.vue";
import { getEdificios } from "@/api/edificioApi";
import { getAulas } from "@/api/aulaApi";
import {
  getComputadoras,
  getProyectores,
  getImpresoras,
  createComputadora,
  createProyector,
  createImpresora,
  deleteEquipo,
  updateComputadora,
} from "@/api/equipoApi";
import { useInventarioModule } from "@/modulos/InventarioModule";
import { createComponente, updateComponente } from "@/api/inventarioApi";

import { getComponenteAlmacen } from "@/api/inventarioApi";

const { obtenerComponentesComputadoraEquipos, fetchInventarioCompleto } =
  useInventarioModule();

const almacenamientos = ref([]);
const cpus = ref([]);
const gpus = ref([]);
const rams = ref([]);
const fuentesPoder = ref([]);
const placasMadre = ref([]);
const aulas = ref([]);
const edificios = ref([]);
const edificioSeleccionado = ref("");
const computadoras = ref([]);
const proyectores = ref([]);
const impresoras = ref([]);
const isModalOpen = ref(false);
const equipoTipo = ref("");
const modalComponenteVisible = ref(false);
const componenteSeleccionado = ref<any>(null);
const tipoComponenteSeleccionado = ref("");
const formData = ref({
  Nombre: "",
  Descripcion: "",
  Estado: "operativo",
  Fecha_instalacion: "",
  Fecha_ultimo_mantenimiento: "",
  SistemaOperativo: "",
  CPU: "",
  GPU: "",
  RAM: "",
  Almacenamiento: "",
  AlmacenamientoPrehecho: "",
  CPUPrehecho: "",
  RAMPrehecho: "",
  GPUPrehecho: "",
  FuentePoderPrehecho: "",
  PlacaMadrePrehecho: "",
  FuentePoder: "",
  PlacaMadre: "",
  Aula: "",
  Edificio: "",
});

function toDateInputFormat(fecha: string) {
  if (!fecha) return "";
  return fecha.split("T")[0];
}

const eliminarEquipo = async ({ tipo, id }: { tipo: string; id: number }) => {
  try {
    const confirmacion = confirm(
      `¿Estás seguro de que deseas eliminar este ${tipo}?`
    );
    if (!confirmacion) return;

    await deleteEquipo(tipo, id);
    console.log(`${tipo} eliminado con ID: ${id}`);
    cargarEquipos(); 
  } catch (error) {
    console.error(`Error al eliminar ${tipo}:`, error);
    const errorMessage =
      error instanceof Error ? error.message : "Error desconocido";
    alert(`Error al eliminar ${tipo}: ${errorMessage}`);
  }
};

const editarComponentes = async (equipo: any, tipo?: string) => {
  let tipoEquipo = tipo || equipoTipo.value || equipo.Tipo || "";
  equipoTipo.value = tipoEquipo;

  if (tipoEquipo === "Computadora") {
    await fetchInventarioCompleto();
    const componentes = await obtenerComponentesComputadoraEquipos(equipo.ID);

    let opcionesAlmacenamientoEdit = almacenamientos.value.map((a) => ({
      ...a,
      texto: a.texto || `${a.Marca} - ${a.Tamaño}GB (${a.Tipo})`,
    }));
    const almacenActual = componentes.almacenamiento;
    let idxAlmacen = opcionesAlmacenamientoEdit.findIndex(
      (o) =>
        o.Marca === almacenActual.Marca &&
        o.Tamaño === almacenActual.Tamaño &&
        o.Tipo === almacenActual.Tipo
    );
    if (almacenActual && idxAlmacen === -1) {
      opcionesAlmacenamientoEdit.unshift({
        ...almacenActual,
        texto: `${almacenActual.Marca} - ${almacenActual.Tamaño}GB (${almacenActual.Tipo}) (actual)`,
      });
      idxAlmacen = 0;
    }

    let opcionesCPUEdit = cpus.value.map((c) => ({
      ...c,
      texto: c.texto || `${c.Marca} - ${c.Velocidad}`,
    }));
    const cpuActual = componentes.cpu;
    let idxCPU = opcionesCPUEdit.findIndex(
      (o) => o.Marca === cpuActual.Marca && o.Velocidad === cpuActual.Velocidad
    );
    if (cpuActual && idxCPU === -1) {
      opcionesCPUEdit.unshift({
        ...cpuActual,
        texto: `${cpuActual.Marca} - ${cpuActual.Velocidad} (actual)`,
      });
      idxCPU = 0;
    }

    let opcionesRAMEdit = rams.value.map((r) => ({
      ...r,
      texto:
        r.texto || `${r.Marca} - ${r.Tipo} - ${r.Tamaño}GB - ${r.Velocidad}`,
    }));
    const ramActual = componentes.ram;
    let idxRAM = opcionesRAMEdit.findIndex(
      (o) =>
        o.Marca === ramActual.Marca &&
        o.Tipo === ramActual.Tipo &&
        o.Tamaño === ramActual.Tamaño &&
        o.Velocidad === ramActual.Velocidad
    );
    if (ramActual && idxRAM === -1) {
      opcionesRAMEdit.unshift({
        ...ramActual,
        texto: `${ramActual.Marca} - ${ramActual.Tipo} - ${ramActual.Tamaño}GB - ${ramActual.Velocidad} (actual)`,
      });
      idxRAM = 0;
    }

    let opcionesGPUEdit = gpus.value.map((g) => ({
      ...g,
      texto: g.texto || `${g.Marca} - ${g.Modelo}`,
    }));
    const gpuActual = componentes.gpu;
    let idxGPU = opcionesGPUEdit.findIndex(
      (o) => o.Marca === gpuActual.Marca && o.Modelo === gpuActual.Modelo
    );
    if (gpuActual && idxGPU === -1) {
      opcionesGPUEdit.unshift({
        ...gpuActual,
        texto: `${gpuActual.Marca} - ${gpuActual.Modelo} (actual)`,
      });
      idxGPU = 0;
    }

    let opcionesFuentePoderEdit = fuentesPoder.value.map((f) => ({
      ...f,
      texto: f.texto || `${f.Marca} - ${f.Potencia}`,
    }));
    const fuenteActual = componentes.fuente_poder;
    let idxFuente = opcionesFuentePoderEdit.findIndex(
      (o) =>
        o.Marca === fuenteActual.Marca &&
        Number(o.Potencia) ===
          Number(String(fuenteActual.Potencia).replace("W", "").trim())
    );
    if (fuenteActual && idxFuente === -1) {
      opcionesFuentePoderEdit.unshift({
        ...fuenteActual,
        texto: `${fuenteActual.Marca} - ${fuenteActual.Potencia} (actual)`,
      });
      idxFuente = 0;
    }

    let opcionesPlacaMadreEdit = placasMadre.value.map((p) => ({
      ...p,
      texto: p.texto || `${p.Marca} - ${p.Modelo}`,
    }));
    const placaActual = componentes.placa_madre;
    let idxPlaca = opcionesPlacaMadreEdit.findIndex(
      (o) => o.Marca === placaActual.Marca && o.Modelo === placaActual.Modelo
    );
    if (placaActual && idxPlaca === -1) {
      opcionesPlacaMadreEdit.unshift({
        ...placaActual,
        texto: `${placaActual.Marca} - ${placaActual.Modelo} (actual)`,
      });
      idxPlaca = 0;
    }

    formData.value = {
      ID_computadora: equipo.ID,
      Nombre: equipo.Nombre,
      Descripcion: equipo.Descripcion,
      Estado: equipo.Estado,
      Fecha_instalacion: toDateInputFormat(equipo.Fecha_instalacion),
      Fecha_ultimo_mantenimiento: toDateInputFormat(
        equipo.Fecha_ultimo_mantenimiento
      ),
      SistemaOperativo:
        equipo.SistemaOperativo ||
        equipo.sistema_operativo ||
        componentes.sistema_operativo ||
        "",
      AlmacenamientoPrehecho: idxAlmacen,
      _opcionesAlmacenamientoEdit: opcionesAlmacenamientoEdit,
      CPUPrehecho: idxCPU,
      _opcionesCPUEdit: opcionesCPUEdit,
      RAMPrehecho: idxRAM,
      _opcionesRAMEdit: opcionesRAMEdit,
      GPUPrehecho: idxGPU,
      _opcionesGPUEdit: opcionesGPUEdit,
      FuentePoderPrehecho: idxFuente,
      _opcionesFuentePoderEdit: opcionesFuentePoderEdit,
      PlacaMadrePrehecho: idxPlaca,
      _opcionesPlacaMadreEdit: opcionesPlacaMadreEdit,
      Aula: equipo.ID_aula,
      Edificio: equipo.ID_edificio,
    };
    isModalOpen.value = true;
    return;
  }

  if (tipoEquipo === "Proyector") {
    formData.value = {
      ID_proyector: equipo.ID,
      Nombre: equipo.Nombre,
      Descripcion: equipo.Descripcion,
      Estado: equipo.Estado,
      Fecha_instalacion: toDateInputFormat(equipo.Fecha_instalacion),
      Fecha_ultimo_mantenimiento: toDateInputFormat(
        equipo.Fecha_ultimo_mantenimiento
      ),
      Vida_util_lente: equipo.Vida_util_lente,
      Tipo_puerto: equipo.Tipo_puerto,
      Lumens: equipo.Lumens,
      Marca: equipo.Marca,
      Modelo: equipo.Modelo,
      Aula: equipo.ID_aula,
      Edificio: equipo.ID_edificio,
    };
    isModalOpen.value = true;
    return;
  }

  if (tipoEquipo === "Impresora") {
    formData.value = {
      ID_impresora: equipo.ID,
      Nombre: equipo.Nombre,
      Descripcion: equipo.Descripcion,
      Estado: equipo.Estado,
      Fecha_instalacion: toDateInputFormat(equipo.Fecha_instalacion),
      Fecha_ultimo_mantenimiento: toDateInputFormat(
        equipo.Fecha_ultimo_mantenimiento
      ),
      Marca: equipo.Marca,
      Modelo: equipo.Modelo,
      Aula: equipo.ID_aula,
      Edificio: equipo.ID_edificio,
    };
    isModalOpen.value = true;
    return;
  }
};

const cargarAulasPorEdificio = async (idEdificio: string | number) => {
  if (!idEdificio) {
    aulas.value = [];
    return;
  }
  try {
    const todasAulas = await getAulas();
    aulas.value = todasAulas.filter(
      (aula: any) => aula.ID_edificio == idEdificio
    );
  } catch (error) {
    aulas.value = [];
  }
};

watch(
  () => formData.value.Edificio,
  (nuevoEdificio: any) => {
    cargarAulasPorEdificio(nuevoEdificio);
    formData.value.Aula = ""; 
  }
);

const cargarComponentes = async () => {
  try {
    cpus.value = await getComponenteAlmacen("cpu");
    gpus.value = await getComponenteAlmacen("gpu");
    rams.value = await getComponenteAlmacen("ram");
    fuentesPoder.value = await getComponenteAlmacen("fuente_poder");
    placasMadre.value = await getComponenteAlmacen("placa_madre");
    almacenamientos.value = await getComponenteAlmacen("almacenamiento");
  } catch (error) {
    console.error("Error al cargar los componentes:", error);
  }
};

const cargarEdificios = async () => {
  try {
    const response = await getEdificios();
    edificios.value = response;
  } catch (error) {
    console.error("Error al cargar los edificios:", error);
  }
};

const cargarEquipos = async () => {
  try {
    const idEdificio = edificioSeleccionado.value;

    computadoras.value = await getComputadoras(idEdificio);
    proyectores.value = await getProyectores(idEdificio);
    impresoras.value = await getImpresoras(idEdificio);
  } catch (error) {
    console.error("Error al cargar los equipos:", error);
  }
};

const abrirFormulario = (tipo: string) => {
  equipoTipo.value = tipo;
  formData.value = {
    Nombre: "",
    Descripcion: "",
    Estado: "Operativo",
    Fecha_instalacion: "",
    Fecha_ultimo_mantenimiento: "",
    SistemaOperativo: "",
    CPU: "",
    GPU: "",
    RAM: "",
    Almacenamiento: "",
    AlmacenamientoPrehecho: "",
    CPUPrehecho: "",
    RAMPrehecho: "",
    GPUPrehecho: "",
    FuentePoderPrehecho: "",
    PlacaMadrePrehecho: "",
    FuentePoder: "",
    PlacaMadre: "",
    Vida_util_lente: null,
    Tipo_puerto: "",
    Lumens: null,
    Marca: "",
    Modelo: "",
    Aula: "",
    Edificio: "",
  };
  isModalOpen.value = true;
};

const cerrarModal = () => {
  isModalOpen.value = false;
};

const opcionesAlmacenamiento = [
  {
    Marca: "Western Digital",
    Tamaño: 1000,
    Tipo: "HDD",
    texto: "Western Digital - 1 TB (HDD)",
  },
  {
    Marca: "Seagate",
    Tamaño: 2000,
    Tipo: "HDD",
    texto: "Seagate - 2 TB (HDD)",
  },
  {
    Marca: "Samsung",
    Tamaño: 256,
    Tipo: "SSD",
    texto: "Samsung - 256 GB (SSD)",
  },
  {
    Marca: "Kingston",
    Tamaño: 480,
    Tipo: "SSD",
    texto: "Kingston - 480 GB (SSD)",
  },
  {
    Marca: "Crucial",
    Tamaño: 500,
    Tipo: "SSD",
    texto: "Crucial - 500 GB (SSD)",
  },
  {
    Marca: "Toshiba",
    Tamaño: 1000,
    Tipo: "HDD",
    texto: "Toshiba - 1 TB (HDD)",
  },
];

const opcionesCPU = [
  { Marca: "intel", Velocidad: "3.4 GHz", texto: "Intel - 3.4 GHz" },
  { Marca: "AMD", Velocidad: "3.8 GHz", texto: "AMD - 3.8 GHz" },
  { Marca: "intel", Velocidad: "2.9 GHz", texto: "Intel - 2.9 GHz" },
  { Marca: "AMD", Velocidad: "3.2 GHz", texto: "AMD - 3.2 GHz" },
  { Marca: "intel", Velocidad: "4.0 GHz", texto: "Intel - 4.0 GHz" },
  { Marca: "AMD", Velocidad: "3.6 GHz", texto: "AMD - 3.6 GHz" },
];

const opcionesRAM = [
  {
    Marca: "Kingston",
    Tipo: "DDR4",
    Tamaño: 8,
    Velocidad: "2666 MHz",
    texto: "Kingston - 8GB DDR4 2666MHz",
  },
  {
    Marca: "Corsair",
    Tipo: "DDR4",
    Tamaño: 16,
    Velocidad: "3200 MHz",
    texto: "Corsair - 16GB DDR4 3200MHz",
  },
  {
    Marca: "Crucial",
    Tipo: "DDR3",
    Tamaño: 4,
    Velocidad: "1600 MHz",
    texto: "Crucial - 4GB DDR3 1600MHz",
  },
  {
    Marca: "ADATA",
    Tipo: "DDR4",
    Tamaño: 8,
    Velocidad: "3000 MHz",
    texto: "ADATA - 8GB DDR4 3000MHz",
  },
  {
    Marca: "Patriot",
    Tipo: "DDR3",
    Tamaño: 8,
    Velocidad: "1866 MHz",
    texto: "Patriot - 8GB DDR3 1866MHz",
  },
  {
    Marca: "Samsung",
    Tipo: "DDR4",
    Tamaño: 16,
    Velocidad: "2666 MHz",
    texto: "Samsung - 16GB DDR4 2666MHz",
  },
];

const opcionesGPU = [
  { Marca: "NVIDIA", Modelo: "GTX 1050 Ti", texto: "NVIDIA - GTX 1050 Ti" },
  { Marca: "NVIDIA", Modelo: "RTX 3060", texto: "NVIDIA - RTX 3060" },
  { Marca: "AMD", Modelo: "Radeon RX 580", texto: "AMD - Radeon RX 580" },
  { Marca: "AMD", Modelo: "Radeon RX 6600", texto: "AMD - Radeon RX 6600" },
  {
    Marca: "NVIDIA",
    Modelo: "GTX 1660 Super",
    texto: "NVIDIA - GTX 1660 Super",
  },
  { Marca: "AMD", Modelo: "Radeon VII", texto: "AMD - Radeon VII" },
];

const opcionesFuentePoder = [
  { Marca: "EVGA", Potencia: 500, texto: "EVGA - 500W" },
  { Marca: "Corsair", Potencia: 650, texto: "Corsair - 650W" },
  { Marca: "Thermaltake", Potencia: 700, texto: "Thermaltake - 700W" },
  { Marca: "Cooler Master", Potencia: 600, texto: "Cooler Master - 600W" },
  { Marca: "Seasonic", Potencia: 550, texto: "Seasonic - 550W" },
];

const opcionesPlacaMadre = [
  { Marca: "ASUS", Modelo: "PRIME B450M-A", texto: "ASUS - PRIME B450M-A" },
  { Marca: "Gigabyte", Modelo: "B550M DS3H", texto: "Gigabyte - B550M DS3H" },
  { Marca: "MSI", Modelo: "B450 TOMAHAWK", texto: "MSI - B450 TOMAHAWK" },
  { Marca: "ASRock", Modelo: "B450M PRO4", texto: "ASRock - B450M PRO4" },
  { Marca: "Biostar", Modelo: "A320MH", texto: "Biostar - A320MH" },
];

const guardarEquipo = async () => {
  try {
    if (equipoTipo.value === "Computadora") {
      const idxAlmacen = formData.value.AlmacenamientoPrehecho;
      const datosAlmacen = (formData.value._opcionesAlmacenamientoEdit ||
        opcionesAlmacenamiento)[idxAlmacen];
      const idxCPU = formData.value.CPUPrehecho;
      const datosCPU = (formData.value._opcionesCPUEdit || opcionesCPU)[idxCPU];
      const idxRAM = formData.value.RAMPrehecho;
      const datosRAM = (formData.value._opcionesRAMEdit || opcionesRAM)[idxRAM];
      const idxGPU = formData.value.GPUPrehecho;
      const datosGPU = (formData.value._opcionesGPUEdit || opcionesGPU)[idxGPU];
      const idxFuente = formData.value.FuentePoderPrehecho;
      const datosFuente = (formData.value._opcionesFuentePoderEdit ||
        opcionesFuentePoder)[idxFuente];
      const idxPlaca = formData.value.PlacaMadrePrehecho;
      const datosPlaca = (formData.value._opcionesPlacaMadreEdit ||
        opcionesPlacaMadre)[idxPlaca];

      if (formData.value.ID_computadora) {
        const computadoraPayload = {
          Nombre: formData.value.Nombre,
          Descripcion: formData.value.Descripcion,
          estado: formData.value.estado,
          Fecha_instalacion: formData.value.Fecha_instalacion,
          Fecha_ultimo_mantenimiento: formData.value.Fecha_ultimo_mantenimiento,
          SistemaOperativo: formData.value.SistemaOperativo,
          ID_Almacenamiento: datosAlmacen.ID_almacenamiento,
          ID_cpu: datosCPU.ID_cpu,
          ID_ram: datosRAM.ID_ram,
          ID_gpu: datosGPU.ID_gpu,
          ID_fuente_poder: datosFuente.ID_fuente_poder,
          ID_placa_madre: datosPlaca.ID_placa_madre,
          ID_aula: formData.value.Aula,
          ID_edificio: formData.value.Edificio,
        };
        await updateComputadora(
          formData.value.ID_computadora,
          computadoraPayload
        );

        const idAlmacen = datosAlmacen.ID_almacenamiento || datosAlmacen.id;
        console.log("Actualizando almacenamiento:", idAlmacen, datosAlmacen);
        await updateComponente("almacenamiento", idAlmacen, {
          ...datosAlmacen,
          estado: "instalado",
          ID_computadora_instalado: formData.value.ID_computadora,
        });
        const idCPU = datosCPU.ID_cpu || datosCPU.id;
        await updateComponente("cpu", idCPU, {
          ...datosCPU,
          estado: "instalado",
          ID_computadora_instalado: formData.value.ID_computadora,
        });

        const idRAM = datosRAM.ID_ram || datosRAM.id;
        await updateComponente("ram", idRAM, {
          ...datosRAM,
          estado: "instalado",
          ID_computadora_instalado: formData.value.ID_computadora,
        });

        const idGPU = datosGPU.ID_gpu || datosGPU.id;
        await updateComponente("gpu", idGPU, {
          ...datosGPU,
          estado: "instalado",
          ID_computadora_instalado: formData.value.ID_computadora,
        });

        const idFuente = datosFuente.ID_fuente_poder || datosFuente.id;
        await updateComponente("fuente_poder", idFuente, {
          ...datosFuente,
          estado: "instalado",
          ID_computadora_instalado: formData.value.ID_computadora,
        });

        const idPlaca = datosPlaca.ID_placa_madre || datosPlaca.id;
        await updateComponente("placa_madre", idPlaca, {
          ...datosPlaca,
          estado: "instalado",
          ID_computadora_instalado: formData.value.ID_computadora,
        });
      } else {
        const almacenamientoCreado = await createComponente("almacenamiento", {
          Tamaño: datosAlmacen.Tamaño,
          Tipo: datosAlmacen.Tipo,
          Marca: datosAlmacen.Marca,
          Estado: "instalado",
          ID_computadora_instalado: null,
        });
        const cpuCreado = await createComponente("cpu", {
          Marca: datosCPU.Marca,
          Velocidad: datosCPU.Velocidad,
          Estado: "instalado",
          ID_computadora_instalado: null,
        });
        const ramCreada = await createComponente("ram", {
          Marca: datosRAM.Marca,
          Tipo: datosRAM.Tipo,
          Tamaño: datosRAM.Tamaño,
          Velocidad: datosRAM.Velocidad,
          Estado: "instalado",
          ID_computadora_instalado: null,
        });
        const gpuCreada = await createComponente("gpu", {
          Marca: datosGPU.Marca,
          Modelo: datosGPU.Modelo,
          Estado: "instalado",
          ID_computadora_instalado: null,
        });
        const fuenteCreada = await createComponente("fuente_poder", {
          Marca: datosFuente.Marca,
          Potencia: datosFuente.Potencia,
          Estado: "instalado",
          ID_computadora_instalado: null,
        });
        const placaCreada = await createComponente("placa_madre", {
          Marca: datosPlaca.Marca,
          Modelo: datosPlaca.Modelo,
          Estado: "instalado",
          ID_computadora_instalado: null,
        });

        const computadoraCreada = await createComputadora({
          ...formData.value,
          Almacenamiento: almacenamientoCreado.id,
          CPU: cpuCreado.id,
          RAM: ramCreada.id,
          GPU: gpuCreada.id,
          FuentePoder: fuenteCreada.id,
          PlacaMadre: placaCreada.id,
        });

        await updateComponente("almacenamiento", almacenamientoCreado.id, {
          ...datosAlmacen,
          Estado: "instalado",
          ID_computadora_instalado: computadoraCreada.id,
        });
        await updateComponente("cpu", cpuCreado.id, {
          ...datosCPU,
          Estado: "instalado",
          ID_computadora_instalado: computadoraCreada.id,
        });
        await updateComponente("ram", ramCreada.id, {
          ...datosRAM,
          Estado: "instalado",
          ID_computadora_instalado: computadoraCreada.id,
        });
        await updateComponente("gpu", gpuCreada.id, {
          ...datosGPU,
          Estado: "instalado",
          ID_computadora_instalado: computadoraCreada.id,
        });
        await updateComponente("fuente_poder", fuenteCreada.id, {
          ...datosFuente,
          Estado: "instalado",
          ID_computadora_instalado: computadoraCreada.id,
        });
        await updateComponente("placa_madre", placaCreada.id, {
          ...datosPlaca,
          Estado: "instalado",
          ID_computadora_instalado: computadoraCreada.id,
        });
      }
    } else if (equipoTipo.value === "Proyector") {
      await createProyector(formData.value);
    } else if (equipoTipo.value === "Impresora") {
      await createImpresora(formData.value);
    }
    cerrarModal();
    cargarEquipos();
  } catch (error) {
    console.error("Error al guardar el equipo:", error);
  }
};

onMounted(async () => {
  await cargarEdificios();
  await cargarEquipos();
  await cargarComponentes();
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

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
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

.section {
  margin-top: 30px;
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h2 {
  margin: 0;
  color: #007bff;
}

.add-button {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.add-button:hover {
  background-color: #0056b3;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  width: 400px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.save-button {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 10px;
}

.save-button:hover {
  background-color: #0056b3;
}

.cancel-button {
  background-color: #ccc;
  color: black;
  border: none;
  padding: 10px 15px;
  border-radius: 4px;
  cursor: pointer;
}

.cancel-button:hover {
  background-color: #999;
}
</style>
