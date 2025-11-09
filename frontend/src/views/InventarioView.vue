<template>
  <div class="inventario-container">
    <h1 class="inventario-title">Inventario de Equipos y Componentes</h1>

    <div class="actions-bar">
      <button class="btn-agregar" @click="abrirModalAgregar">
        <i class="fas fa-plus"></i> Agregar Componente
      </button>
    </div>

    <div class="filtros-container">
      <div class="filtro-group">
        <label for="filtro-edificio" class="filtro-label">Edificio:</label>
        <select
          id="filtro-edificio"
          v-model="filtroEdificio"
          class="filtro-select"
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
      </div>

      <div class="filtro-group">
        <label for="filtro-estado" class="filtro-label">Estado:</label>
        <select id="filtro-estado" v-model="filtroEstado" class="filtro-select">
          <option value="">Todos</option>
          <option value="operativo">Operativo</option>
          <option value="en mantenimiento">En mantenimiento</option>
          <option value="fuera de servicio">Fuera de servicio</option>
          <option value="en_almacen">En almacén</option>
        </select>
      </div>

      <div class="filtro-group">
        <label for="filtro-busqueda" class="filtro-label">Buscar:</label>
        <input
          id="filtro-busqueda"
          v-model="filtroBusqueda"
          type="text"
          placeholder="Nombre, marca o modelo..."
          class="filtro-input"
        />
      </div>
    </div>

    <div class="tabs-container">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="tabActual = tab.id"
        :class="['tab-button', { active: tabActual === tab.id }]"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="tab-content">
      <div v-if="tabActual === 'equipos'" class="equipos-grid">
        <div class="equipo-categoria">
          <h2 class="categoria-title">Computadoras</h2>
          <div class="equipos-list">
            <div
              v-for="computadora in computadorasFiltradas"
              :key="computadora.ID_computadora"
              class="equipo-card"
            >
              <div class="equipo-header">
                <h3>{{ computadora.Nombre }}</h3>
                <span :class="['estado-badge', computadora.Estado]">
                  {{ formatEstado(computadora.Estado) }}
                </span>
              </div>
              <div class="equipo-body">
                <p>
                  <strong>Sistema:</strong> {{ computadora.SistemaOperativo }}
                </p>
                <p>
                  <strong>Ubicación:</strong>
                  {{
                    obtenerUbicacion(
                      computadora.ID_edificio,
                      computadora.ID_aula
                    )
                  }}
                </p>
                <p>
                  <strong>Último mantenimiento:</strong>
                  {{ formatFecha(computadora.Fecha_ultimo_mantenimiento) }}
                </p>
              </div>
              <div class="equipo-footer">
                <button
                  class="btn-detalle"
                  @click="verDetallesComputadora(computadora.ID_computadora)"
                >
                  Ver componentes
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="equipo-categoria">
          <h2 class="categoria-title">Proyectores</h2>
          <div class="equipos-list">
            <div
              v-for="proyector in proyectoresFiltrados"
              :key="proyector.ID_proyector"
              class="equipo-card"
            >
              <div class="equipo-header">
                <h3>{{ proyector.Nombre }}</h3>
                <span :class="['estado-badge', proyector.Estado]">
                  {{ formatEstado(proyector.Estado) }}
                </span>
              </div>
              <div class="equipo-body">
                <p>
                  <strong>Marca/Modelo:</strong> {{ proyector.Marca }}
                  {{ proyector.Modelo }}
                </p>
                <p>
                  <strong>Ubicación:</strong>
                  {{
                    obtenerUbicacion(proyector.ID_edificio, proyector.ID_aula)
                  }}
                </p>
                <p><strong>Lúmenes:</strong> {{ proyector.Lumens }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="equipo-categoria">
          <h2 class="categoria-title">Impresoras</h2>
          <div class="equipos-list">
            <div
              v-for="impresora in impresorasFiltradas"
              :key="impresora.ID_impresora"
              class="equipo-card"
            >
              <div class="equipo-header">
                <h3>{{ impresora.Nombre }}</h3>
                <span :class="['estado-badge', impresora.Estado]">
                  {{ formatEstado(impresora.Estado) }}
                </span>
              </div>
              <div class="equipo-body">
                <p>
                  <strong>Marca/Modelo:</strong> {{ impresora.Marca }}
                  {{ impresora.Modelo }}
                </p>
                <p>
                  <strong>Ubicación:</strong>
                  {{
                    obtenerUbicacion(impresora.ID_edificio, impresora.ID_aula)
                  }}
                </p>
                <p>
                  <strong>Último mantenimiento:</strong>
                  {{ formatFecha(impresora.Fecha_ultimo_mantenimiento) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="tabActual === 'componentes'" class="componentes-grid">
        <div class="componente-categoria">
          <h2 class="categoria-title">Almacenamiento</h2>
          <InventarioComponent
            :componentes="almacenamientoFiltrado"
            tipo="almacenamiento"
            @verDetalle="verDetallesComponente"
            @editar="abrirModalEditar"
            @eliminar="confirmarEliminarComponente"
          />
        </div>

        <div class="componente-categoria">
          <h2 class="categoria-title">Procesadores</h2>
          <InventarioComponent
            :componentes="cpusFiltrados"
            tipo="cpu"
            @verDetalle="verDetallesComponente"
            @editar="abrirModalEditar"
            @eliminar="confirmarEliminarComponente"
          />
        </div>

        <div class="componente-categoria">
          <h2 class="categoria-title">Tarjetas Gráficas</h2>
          <InventarioComponent
            :componentes="gpusFiltrados"
            tipo="gpu"
            @verDetalle="verDetallesComponente"
            @editar="abrirModalEditar"
            @eliminar="confirmarEliminarComponente"
          />
        </div>

        <div class="componente-categoria">
          <h2 class="categoria-title">Memoria RAM</h2>
          <InventarioComponent
            :componentes="ramsFiltrados"
            tipo="ram"
            @verDetalle="verDetallesComponente"
            @editar="abrirModalEditar"
            @eliminar="confirmarEliminarComponente"
          />
        </div>

        <div class="componente-categoria">
          <h2 class="categoria-title">Fuentes de Poder</h2>
          <InventarioComponent
            :componentes="fuentesFiltradas"
            tipo="fuente_poder"
            @verDetalle="verDetallesComponente"
            @editar="abrirModalEditar"
            @eliminar="confirmarEliminarComponente"
          />
        </div>

        <div class="componente-categoria">
          <h2 class="categoria-title">Placas Madre</h2>
          <InventarioComponent
            :componentes="placasFiltradas"
            tipo="placa_madre"
            @verDetalle="verDetallesComponente"
            @editar="abrirModalEditar"
            @eliminar="confirmarEliminarComponente"
          />
        </div>
      </div>
    </div>

    <div
      v-if="modalAgregarVisible"
      class="modal-overlay"
      @click.self="cerrarModalAgregar"
    >
      <div class="modal-content">
        <button class="close-button" @click="cerrarModalAgregar">
          &times;
        </button>

        <h2>Agregar Nuevo Componente</h2>

        <div class="form-group">
          <label>Tipo de Componente:</label>
          <select v-model="nuevoComponente.tipo" class="form-select">
            <option value="almacenamiento">Almacenamiento</option>
            <option value="cpu">Procesador</option>
            <option value="gpu">Tarjeta Gráfica</option>
            <option value="ram">Memoria RAM</option>
            <option value="fuente_poder">Fuente de Poder</option>
            <option value="placa_madre">Placa Madre</option>
          </select>
        </div>

        <template v-if="nuevoComponente.tipo === 'almacenamiento'">
          <div class="form-group">
            <label>Tamaño (GB):</label>
            <select
              v-model="nuevoComponente.Tamaño"
              class="form-select"
              required
            >
              <option :value="120">120 GB</option>
              <option :value="240">240 GB</option>
              <option :value="256">256 GB</option>
              <option :value="500">500 GB</option>
              <option :value="512">512 GB</option>
              <option :value="1000">1 TB</option>
              <option :value="2000">2 TB</option>
              <option :value="4000">4 TB</option>
              <option :value="8000">8 TB</option>
            </select>
          </div>
          <div class="form-group">
            <label>Tipo:</label>
            <select v-model="nuevoComponente.Tipo" class="form-select" required>
              <option value="HDD">HDD</option>
              <option value="SSD">SSD</option>
            </select>
          </div>
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="nuevoComponente.Marca"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="nuevoComponente.tipo === 'cpu'">
          <div class="form-group">
            <label>Marca:</label>
            <select
              v-model="nuevoComponente.Marca"
              class="form-select"
              required
            >
              <option value="intel">Intel</option>
              <option value="AMD">AMD</option>
            </select>
          </div>
          <div class="form-group">
            <label>Velocidad:</label>
            <input
              v-model="nuevoComponente.Velocidad"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="nuevoComponente.tipo === 'gpu'">
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="nuevoComponente.Marca"
              type="text"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Modelo:</label>
            <input
              v-model="nuevoComponente.Modelo"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="nuevoComponente.tipo === 'ram'">
          <div class="form-group">
            <label>Tipo:</label>
            <select v-model="nuevoComponente.Tipo" class="form-select" required>
              <option value="DDR3">DDR3</option>
              <option value="DDR4">DDR4</option>
              <option value="DDR5">DDR5</option>
            </select>
          </div>
          <div class="form-group">
            <label>Tamaño (GB):</label>
            <select
              v-model="nuevoComponente.Tamaño"
              class="form-select"
              required
            >
              <option :value="1">1 GB</option>
              <option :value="2">2 GB</option>
              <option :value="4">4 GB</option>
              <option :value="8">8 GB</option>
              <option :value="16">16 GB</option>
              <option :value="32">32 GB</option>
              <option :value="64">64 GB</option>
              <option :value="128">128 GB</option>
            </select>
          </div>
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="nuevoComponente.Marca"
              type="text"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Velocidad:</label>
            <input
              v-model="nuevoComponente.Velocidad"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="nuevoComponente.tipo === 'fuente_poder'">
          <div class="form-group">
            <label>Potencia:</label>
            <input
              v-model="nuevoComponente.Potencia"
              type="text"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="nuevoComponente.Marca"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="nuevoComponente.tipo === 'placa_madre'">
          <div class="form-group">
            <label>Tamaño:</label>
            <input
              v-model="nuevoComponente.Tamaño"
              type="number"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="nuevoComponente.Marca"
              type="text"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Modelo:</label>
            <input
              v-model="nuevoComponente.Modelo"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <div class="form-actions">
          <button
            type="button"
            @click="cerrarModalAgregar"
            class="btn-cancelar"
          >
            Cancelar
          </button>
          <button type="button" @click="agregarComponente" class="btn-guardar">
            Guardar
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="modalEditarVisible"
      class="modal-overlay"
      @click.self="cerrarModalEditar"
    >
      <div class="modal-content">
        <button class="close-button" @click="cerrarModalEditar">&times;</button>

        <h2>Editar Componente</h2>

        <template v-if="tipoComponenteEditando === 'almacenamiento'">
          <div class="form-group">
            <label>Tamaño (GB):</label>
            <select
              v-model="componenteEditando.tamaño"
              class="form-select"
              required
            >
              <option :value="120">120 GB</option>
              <option :value="240">240 GB</option>
              <option :value="256">256 GB</option>
              <option :value="500">500 GB</option>
              <option :value="512">512 GB</option>
              <option :value="1000">1 TB</option>
              <option :value="2000">2 TB</option>
              <option :value="4000">4 TB</option>
              <option :value="8000">8 TB</option>
            </select>
          </div>
          <div class="form-group">
            <label>Tipo:</label>
            <select
              v-model="componenteEditando.tipo"
              class="form-select"
              required
            >
              <option value="HDD">HDD</option>
              <option value="SSD">SSD</option>
            </select>
          </div>
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="componenteEditando.marca"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="tipoComponenteEditando === 'cpu'">
          <div class="form-group">
            <label>Marca:</label>
            <select
              v-model="componenteEditando.marca"
              class="form-select"
              required
            >
              <option value="intel">Intel</option>
              <option value="AMD">AMD</option>
            </select>
          </div>
          <div class="form-group">
            <label>Velocidad:</label>
            <input
              v-model="componenteEditando.velocidad"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="tipoComponenteEditando === 'gpu'">
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="componenteEditando.marca"
              type="text"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Modelo:</label>
            <input
              v-model="componenteEditando.modelo"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="tipoComponenteEditando === 'ram'">
          <div class="form-group">
            <label>Tipo:</label>
            <select
              v-model="componenteEditando.tipo"
              class="form-select"
              required
            >
              <option value="DDR3">DDR3</option>
              <option value="DDR4">DDR4</option>
              <option value="DDR5">DDR5</option>
            </select>
          </div>
          <div class="form-group">
            <label>Tamaño (GB):</label>
            <select
              v-model="componenteEditando.tamaño"
              class="form-select"
              required
            >
              <option :value="4">4 GB</option>
              <option :value="8">8 GB</option>
              <option :value="16">16 GB</option>
              <option :value="32">32 GB</option>
              <option :value="64">64 GB</option>
              <option :value="128">128 GB</option>
            </select>
          </div>
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="componenteEditando.marca"
              type="text"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Velocidad:</label>
            <input
              v-model="componenteEditando.velocidad"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="tipoComponenteEditando === 'fuente_poder'">
          <div class="form-group">
            <label>Potencia:</label>
            <input
              v-model="componenteEditando.potencia"
              type="text"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="componenteEditando.marca"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <template v-if="tipoComponenteEditando === 'placa_madre'">
          <div class="form-group">
            <label>Tamaño:</label>
            <input
              v-model="componenteEditando.tamaño"
              type="number"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Marca:</label>
            <input
              v-model="componenteEditando.marca"
              type="text"
              class="form-input"
              required
            />
          </div>
          <div class="form-group">
            <label>Modelo:</label>
            <input
              v-model="componenteEditando.modelo"
              type="text"
              class="form-input"
              required
            />
          </div>
        </template>

        <div class="form-actions">
          <button type="button" @click="cerrarModalEditar" class="btn-cancelar">
            Cancelar
          </button>
          <button
            type="button"
            @click="actualizarComponente"
            class="btn-guardar"
          >
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="modalComputadoraVisible"
      class="modal-overlay"
      @click.self="cerrarModalComputadora"
    >
      <div class="modal-content">
        <button class="close-button" @click="cerrarModalComputadora">
          &times;
        </button>

        <h2>Componentes de {{ computadoraSeleccionada?.Nombre }}</h2>

        <div v-if="loadingComponentes" class="loading-message">
          Cargando componentes...
        </div>

        <div v-else-if="errorComponentes" class="error-message">
          {{ errorComponentes }}
        </div>

        <div v-else class="componentes-computadora">
          <div
            class="componente-item"
            v-for="(componente, tipo) in componentesComputadora"
            :key="tipo"
          >
            <h3>{{ formatTipoComponente(tipo) }}</h3>
            <div class="detalle-componente">
              <p v-if="componente.Marca || componente.marca">
                <strong>Marca:</strong>
                {{ componente.Marca || componente.marca }}
              </p>
              <p v-if="componente.Modelo || componente.modelo">
                <strong>Modelo:</strong>
                {{ componente.Modelo || componente.modelo }}
              </p>
              <p v-if="componente.Tamaño">
                <strong>Tamaño:</strong> {{ componente.Tamaño }}
                {{ tipo === "ram" ? "GB" : "GB" }}
              </p>
              <p v-if="componente.Velocidad">
                <strong>Velocidad:</strong> {{ componente.Velocidad }}
              </p>
              <p v-if="componente.Tipo">
                <strong>Tipo:</strong> {{ componente.Tipo }}
              </p>
              <p v-if="componente.Potencia">
                <strong>Potencia:</strong> {{ componente.Potencia }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="modalComponenteVisible"
      class="modal-overlay"
      @click.self="cerrarModalComponente"
    >
      <div class="modal-content">
        <button class="close-button" @click="cerrarModalComponente">
          &times;
        </button>

        <h2>Detalles del Componente</h2>

        <div v-if="loadingDetalleComponente" class="loading-message">
          Cargando detalles del componente...
        </div>

        <div v-else-if="errorDetalleComponente" class="error-message">
          {{ errorDetalleComponente }}
        </div>

        <div v-else class="detalle-componente-completo">
          <div class="componente-header">
            <h3>
              {{ componenteSeleccionado.Marca || componenteSeleccionado.marca }}
              {{
                componenteSeleccionado.Modelo ||
                componenteSeleccionado.modelo ||
                componenteSeleccionado.Nombre
              }}
            </h3>
            <span
              :class="[
                'estado-badge',
                componenteSeleccionado.estado || componenteSeleccionado.Estado,
              ]"
            >
              {{
                formatEstado(
                  componenteSeleccionado.estado || componenteSeleccionado.Estado
                )
              }}
            </span>
          </div>

          <div class="componente-body">
            <div class="detalle-section">
              <h4>Especificaciones Técnicas</h4>
              <div class="specs-grid">
                <div v-if="componenteSeleccionado.Tamaño" class="spec-item">
                  <strong>Tamaño:</strong> {{ componenteSeleccionado.Tamaño }}
                  {{ tipoComponenteSeleccionado === "ram" ? "GB" : "GB" }}
                </div>
                <div v-if="componenteSeleccionado.Velocidad" class="spec-item">
                  <strong>Velocidad:</strong>
                  {{ componenteSeleccionado.Velocidad }}
                </div>
                <div v-if="componenteSeleccionado.Potencia" class="spec-item">
                  <strong>Potencia:</strong>
                  {{ componenteSeleccionado.Potencia }}W
                </div>
                <div v-if="componenteSeleccionado.Tipo" class="spec-item">
                  <strong>Tipo:</strong> {{ componenteSeleccionado.Tipo }}
                </div>
                <div v-if="componenteSeleccionado.Capacidad" class="spec-item">
                  <strong>Capacidad:</strong>
                  {{ componenteSeleccionado.Capacidad }}
                </div>
                <div v-if="componenteSeleccionado.Nucleos" class="spec-item">
                  <strong>Núcleos:</strong> {{ componenteSeleccionado.Nucleos }}
                </div>
                <div v-if="componenteSeleccionado.Hilos" class="spec-item">
                  <strong>Hilos:</strong> {{ componenteSeleccionado.Hilos }}
                </div>
                <div v-if="componenteSeleccionado.Frecuencia" class="spec-item">
                  <strong>Frecuencia:</strong>
                  {{ componenteSeleccionado.Frecuencia }}
                </div>
                <div v-if="componenteSeleccionado.VRAM" class="spec-item">
                  <strong>VRAM:</strong> {{ componenteSeleccionado.VRAM }}GB
                </div>
                <div v-if="componenteSeleccionado.Socket" class="spec-item">
                  <strong>Socket:</strong> {{ componenteSeleccionado.Socket }}
                </div>
                <div v-if="componenteSeleccionado.Formato" class="spec-item">
                  <strong>Formato:</strong> {{ componenteSeleccionado.Formato }}
                </div>
              </div>
            </div>

            <div
              class="detalle-section"
              v-if="componenteSeleccionado.Descripcion"
            >
              <h4>Descripción</h4>
              <p>{{ componenteSeleccionado.Descripcion }}</p>
            </div>

            <div class="detalle-section">
              <h4>Información Adicional</h4>
              <div class="info-grid">
                <div
                  v-if="componenteSeleccionado.Fecha_adquisicion"
                  class="info-item"
                >
                  <strong>Fecha de adquisición:</strong>
                  {{ formatFecha(componenteSeleccionado.Fecha_adquisicion) }}
                </div>
                <div
                  v-if="componenteSeleccionado.Fecha_ultimo_mantenimiento"
                  class="info-item"
                >
                  <strong>Último mantenimiento:</strong>
                  {{
                    formatFecha(
                      componenteSeleccionado.Fecha_ultimo_mantenimiento
                    )
                  }}
                </div>
                <div v-if="componenteSeleccionado.Proveedor" class="info-item">
                  <strong>Proveedor:</strong>
                  {{ componenteSeleccionado.Proveedor }}
                </div>
                <div
                  v-if="componenteSeleccionado.Numero_serie"
                  class="info-item"
                >
                  <strong>Número de serie:</strong>
                  {{ componenteSeleccionado.Numero_serie }}
                </div>
                <div
                  v-if="componenteSeleccionado.ID_computadora_instalado"
                  class="info-item"
                >
                  <strong>Instalado en:</strong> Computadora #{{
                    componenteSeleccionado.ID_computadora_instalado
                  }}
                  <button
                    v-if="componenteSeleccionado.ID_computadora_instalado"
                    @click="
                      verComputadoraAsociada(
                        componenteSeleccionado.ID_computadora_instalado
                      )
                    "
                    class="btn-link"
                  >
                    Ver computadora
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="componente-footer">
            <button class="btn-editar" @click="abrirModalEditarDesdeDetalle">
              Editar Componente
            </button>
            <button
              class="btn-eliminar"
              @click="confirmarEliminarComponenteDesdeDetalle"
              v-if="!componenteSeleccionado.ID_computadora_instalado"
            >
              Eliminar Componente
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive } from "vue";
import { useInventarioModule } from "@/modulos/InventarioModule";
import { getEdificios } from "@/api/edificioApi";
import InventarioComponent from "@/components/InventarioComponent.vue";

const {
  inventario,
  loading,
  error,
  fetchInventarioCompleto,
  obtenerComponentesComputadora,
  agregarComponente: agregarComponenteAPI,
  actualizarComponente: actualizarComponenteAPI,
  eliminarComponente: eliminarComponenteAPI,
} = useInventarioModule();

const filtroEdificio = ref("");
const filtroEstado = ref("");
const filtroBusqueda = ref("");
const edificios = ref([]);
const edificioSeleccionado = ref("");

const cargarEdificios = async () => {
  try {
    const response = await getEdificios();
    edificios.value = response;
  } catch (error) {
    console.error("Error al cargar los edificios:", error);
  }
};

const tabs = [
  { id: "equipos", label: "Equipos" },
  { id: "componentes", label: "Componentes" },
];
const tabActual = ref("equipos");

const modalAgregarVisible = ref(false);
const modalEditarVisible = ref(false);
const modalComputadoraVisible = ref(false);
const modalComponenteVisible = ref(false);

const nuevoComponente = reactive({
  tipo: "almacenamiento",
  estado: "en_almacen",
  Tamaño: 0,
  Tipo: "SSD",
  Marca: "",
  Modelo: "",
  Velocidad: "",
  Potencia: "",
});
const componenteEditando = reactive({
  id: 0,
  tipo: "",
  marca: "",
  modelo: "",
  estado: "",
  tamaño: 0,
  velocidad: "",
  potencia: "",
});

const tipoComponenteEditando = ref("");

const computadoraSeleccionada = ref<any>(null);
const componentesComputadora = ref<any>({});
const componenteSeleccionado = ref<any>({});
const tipoComponenteSeleccionado = ref("");

const loadingComponentes = ref(false);
const errorComponentes = ref("");
const loadingDetalleComponente = ref(false);
const errorDetalleComponente = ref("");

const computadorasFiltradas = computed(() => {
  let filtered = inventario.value.computadora || [];

  if (filtroEdificio.value) {
    filtered = filtered.filter((c) => c.ID_edificio == filtroEdificio.value);
  }

  if (filtroEstado.value) {
    filtered = filtered.filter((c) => c.Estado === filtroEstado.value);
  }

  if (filtroBusqueda.value) {
    const search = filtroBusqueda.value.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.Nombre?.toLowerCase().includes(search) ||
        c.SistemaOperativo?.toLowerCase().includes(search)
    );
  }

  return filtered;
});

const proyectoresFiltrados = computed(() => {
  let filtered = inventario.value.proyector || [];

  if (filtroEdificio.value) {
    filtered = filtered.filter((c) => c.ID_edificio == filtroEdificio.value);
  }

  if (filtroEstado.value) {
    filtered = filtered.filter((c) => c.Estado === filtroEstado.value);
  }

  if (filtroBusqueda.value) {
    const search = filtroBusqueda.value.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.Nombre?.toLowerCase().includes(search) ||
        c.Marca?.toLowerCase().includes(search) ||
        c.Modelo?.toLowerCase().includes(search)
    );
  }

  return filtered;
});

const impresorasFiltradas = computed(() => {
  let filtered = inventario.value.impresora || [];

  if (filtroEdificio.value) {
    filtered = filtered.filter((c) => c.ID_edificio == filtroEdificio.value);
  }

  if (filtroEstado.value) {
    filtered = filtered.filter((c) => c.Estado === filtroEstado.value);
  }

  if (filtroBusqueda.value) {
    const search = filtroBusqueda.value.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.Nombre?.toLowerCase().includes(search) ||
        c.Marca?.toLowerCase().includes(search) ||
        c.Modelo?.toLowerCase().includes(search)
    );
  }

  return filtered;
});

const almacenamientoFiltrado = computed(() => {
  return filtrarComponentes(inventario.value.almacenamiento);
});

const cpusFiltrados = computed(() => {
  return filtrarComponentes(inventario.value.cpu);
});

const gpusFiltrados = computed(() => {
  return filtrarComponentes(inventario.value.gpu);
});

const ramsFiltrados = computed(() => {
  return filtrarComponentes(inventario.value.ram);
});

const fuentesFiltradas = computed(() => {
  return filtrarComponentes(inventario.value.fuente_poder);
});

const placasFiltradas = computed(() => {
  return filtrarComponentes(inventario.value.placa_madre);
});

const filtrarComponentes = (componentes: any[]) => {
  if (!componentes) return [];

  let filtered = [...componentes];

  if (filtroEstado.value) {
    filtered = filtered.filter((c) => c.estado === filtroEstado.value);
  }

  if (filtroBusqueda.value) {
    const search = filtroBusqueda.value.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.Marca?.toLowerCase().includes(search) ||
        c.marca?.toLowerCase().includes(search) ||
        c.Modelo?.toLowerCase().includes(search) ||
        c.modelo?.toLowerCase().includes(search) ||
        c.Nombre?.toLowerCase().includes(search)
    );
  }

  return filtered;
};

const obtenerUbicacion = (idEdificio: number, idAula: number) => {
  const edificio = edificios.value.find((e) => e.ID_edificio === idEdificio);
  return `${edificio?.nombre || "Desconocido"} - Aula ${idAula}`;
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
  if (!fecha) return "N/A";
  return new Date(fecha).toLocaleDateString();
};

const formatTipoComponente = (tipo: string) => {
  const nombres: Record<string, string> = {
    almacenamiento: "Almacenamiento",
    cpu: "Procesador",
    gpu: "Tarjeta Gráfica",
    ram: "Memoria RAM",
    fuente_poder: "Fuente de Poder",
    placa_madre: "Placa Madre",
  };
  return nombres[tipo] || tipo;
};

const abrirModalAgregar = () => {
  nuevoComponente.Marca = "";
  nuevoComponente.Modelo = "";
  nuevoComponente.Tamaño = 256;
  nuevoComponente.Tipo = "SSD";
  nuevoComponente.Velocidad = "";
  nuevoComponente.Potencia = "";

  modalAgregarVisible.value = true;
};

const cerrarModalAgregar = () => {
  modalAgregarVisible.value = false;
};

const abrirModalEditar = (tipo: string, id: number) => {
  const componente = inventario.value[tipo]?.find(
    (c: any) => c[`ID_${tipo}`] === id
  );

  if (componente) {
    tipoComponenteEditando.value = tipo;
    componenteEditando.id = id;
    componenteEditando.estado = componente.estado || "en_almacen";

    componenteEditando.marca = "";
    componenteEditando.modelo = "";
    componenteEditando.tipo = "";
    componenteEditando.tamaño = 0;
    componenteEditando.velocidad = "";
    componenteEditando.potencia = "";

    switch (tipo) {
      case "almacenamiento":
        componenteEditando.marca = componente.Marca || "";
        componenteEditando.tipo = componente.Tipo || "SSD";
        componenteEditando.tamaño = componente.Tamaño || 0;
        break;
      case "cpu":
        componenteEditando.marca = componente.Marca || "intel";
        componenteEditando.velocidad = componente.Velocidad || "";
        break;
      case "gpu":
        componenteEditando.marca = componente.Marca || "";
        componenteEditando.modelo = componente.Modelo || "";
        break;
      case "ram":
        componenteEditando.tipo = componente.Tipo || "DDR4";
        componenteEditando.tamaño = componente.Tamaño || 0;
        componenteEditando.marca = componente.Marca || "";
        componenteEditando.velocidad = componente.Velocidad || "";
        break;
      case "fuente_poder":
        componenteEditando.potencia = componente.Potencia || "";
        componenteEditando.marca = componente.Marca || "";
        break;
      case "placa_madre":
        componenteEditando.tamaño = componente.Tamaño || 0;
        componenteEditando.marca = componente.Marca || "";
        componenteEditando.modelo = componente.Modelo || "";
        break;
    }

    modalEditarVisible.value = true;
  }
};

const abrirModalEditarDesdeDetalle = () => {
  abrirModalEditar(
    tipoComponenteSeleccionado.value,
    componenteSeleccionado.value[`ID_${tipoComponenteSeleccionado.value}`]
  );
  cerrarModalComponente();
};

const cerrarModalEditar = () => {
  modalEditarVisible.value = false;
};

const agregarComponente = async () => {
  try {
    nuevoComponente.estado = "en_almacen";
    let componenteData = { estado: nuevoComponente.estado };

    switch (nuevoComponente.tipo) {
      case "almacenamiento":
        componenteData = {
          ...componenteData,
          Tamaño: nuevoComponente.Tamaño,
          Tipo: nuevoComponente.Tipo,
          Marca: nuevoComponente.Marca,
        };
        break;
      case "cpu":
        componenteData = {
          ...componenteData,
          Marca: nuevoComponente.Marca,
          Velocidad: nuevoComponente.Velocidad,
        };
        break;
      case "gpu":
        componenteData = {
          ...componenteData,
          Marca: nuevoComponente.Marca,
          Modelo: nuevoComponente.Modelo,
        };
        break;
      case "ram":
        componenteData = {
          ...componenteData,
          Tipo: nuevoComponente.Tipo,
          Tamaño: nuevoComponente.Tamaño,
          Marca: nuevoComponente.Marca,
          Velocidad: nuevoComponente.Velocidad,
        };
        break;
      case "fuente_poder":
        componenteData = {
          ...componenteData,
          Potencia: nuevoComponente.Potencia,
          Marca: nuevoComponente.Marca,
        };
        break;
      case "placa_madre":
        componenteData = {
          ...componenteData,
          Tamaño: nuevoComponente.Tamaño,
          Marca: nuevoComponente.Marca,
          Modelo: nuevoComponente.Modelo,
        };
        break;
    }

    await agregarComponenteAPI(nuevoComponente.tipo, componenteData);
    await fetchInventarioCompleto();
    cerrarModalAgregar();
  } catch (error) {
    console.error("Error al agregar componente:", error);
  }
};

const actualizarComponente = async () => {
  try {
    let componenteData = { estado: componenteEditando.estado };

    switch (tipoComponenteEditando.value) {
      case "almacenamiento":
        componenteData = {
          ...componenteData,
          Marca: componenteEditando.marca,
          Tipo: componenteEditando.tipo,
          Tamaño: componenteEditando.tamaño,
        };
        break;
      case "cpu":
        componenteData = {
          ...componenteData,
          Marca: componenteEditando.marca,
          Velocidad: componenteEditando.velocidad,
        };
        break;
      case "gpu":
        componenteData = {
          ...componenteData,
          Marca: componenteEditando.marca,
          Modelo: componenteEditando.modelo,
        };
        break;
      case "ram":
        componenteData = {
          ...componenteData,
          Tipo: componenteEditando.tipo,
          Tamaño: componenteEditando.tamaño,
          Marca: componenteEditando.marca,
          Velocidad: componenteEditando.velocidad,
        };
        break;
      case "fuente_poder":
        componenteData = {
          ...componenteData,
          Potencia: componenteEditando.potencia,
          Marca: componenteEditando.marca,
        };
        break;
      case "placa_madre":
        componenteData = {
          ...componenteData,
          Tamaño: componenteEditando.tamaño,
          Marca: componenteEditando.marca,
          Modelo: componenteEditando.modelo,
        };
        break;
    }

    await actualizarComponenteAPI(
      tipoComponenteEditando.value,
      componenteEditando.id,
      componenteData
    );
    await fetchInventarioCompleto();
    cerrarModalEditar();
  } catch (error) {
    console.error("Error al actualizar componente:", error);
  }
};

const confirmarEliminarComponente = (tipo: string, id: number) => {
  if (confirm("¿Está seguro que desea eliminar este componente?")) {
    eliminarComponente(tipo, id);
  }
};

const confirmarEliminarComponenteDesdeDetalle = () => {
  confirmarEliminarComponente(
    tipoComponenteSeleccionado.value,
    componenteSeleccionado.value[`ID_${tipoComponenteSeleccionado.value}`]
  );
};

const eliminarComponente = async (tipo: string, id: number) => {
  try {
    await eliminarComponenteAPI(tipo, id);
    await fetchInventarioCompleto();
    if (modalComponenteVisible.value) {
      cerrarModalComponente();
    }
  } catch (error) {
    console.error("Error al eliminar componente:", error);
  }
};

const verDetallesComputadora = async (id: number) => {
  try {
    loadingComponentes.value = true;
    errorComponentes.value = "";
    modalComputadoraVisible.value = true;

    computadoraSeleccionada.value = inventario.value.computadora.find(
      (c: any) => c.ID_computadora === id
    );

    if (computadoraSeleccionada.value) {
      componentesComputadora.value = await obtenerComponentesComputadora(id);
    }
  } catch (err) {
    errorComponentes.value = "Error al cargar los componentes";
    console.error(err);
  } finally {
    loadingComponentes.value = false;
  }
};

const cerrarModalComputadora = () => {
  modalComputadoraVisible.value = false;
  computadoraSeleccionada.value = null;
  componentesComputadora.value = {};
};

const verDetallesComponente = (tipo: string, id: number) => {
  loadingDetalleComponente.value = true;
  errorDetalleComponente.value = "";

  try {
    const componente = inventario.value[tipo]?.find(
      (c: any) => c[`ID_${tipo}`] === id
    );

    if (componente) {
      componenteSeleccionado.value = componente;
      tipoComponenteSeleccionado.value = tipo;
      modalComponenteVisible.value = true;
    } else {
      errorDetalleComponente.value = "Componente no encontrado";
    }
  } catch (err) {
    errorDetalleComponente.value =
      "Error al cargar los detalles del componente";
    console.error(err);
  } finally {
    loadingDetalleComponente.value = false;
  }
};

const cerrarModalComponente = () => {
  modalComponenteVisible.value = false;
  componenteSeleccionado.value = {};
  tipoComponenteSeleccionado.value = "";
};

const verComputadoraAsociada = (idComputadora: number) => {
  cerrarModalComponente();
  verDetallesComputadora(idComputadora);
};

onMounted(async () => {
  await fetchInventarioCompleto();
  await cargarEdificios();
});
</script>

<style scoped>
.inventario-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.inventario-title {
  text-align: center;
  margin-bottom: 30px;
  color: #2c3e50;
}

.actions-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
}

.btn-agregar {
  background-color: #28a745;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-agregar:hover {
  background-color: #218838;
}

.filtros-container {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.filtro-group {
  display: flex;
  flex-direction: column;
  min-width: 200px;
}

.filtro-label {
  margin-bottom: 5px;
  font-weight: 500;
}

.filtro-select,
.filtro-input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.tabs-container {
  display: flex;
  border-bottom: 1px solid #ddd;
  margin-bottom: 20px;
}

.tab-button {
  padding: 10px 20px;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-weight: 500;
  color: #555;
}

.tab-button.active {
  border-bottom-color: #3498db;
  color: #3498db;
}

.equipos-grid,
.componentes-grid {
  display: grid;
  gap: 30px;
}

.equipo-categoria,
.componente-categoria {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.categoria-title {
  margin-top: 0;
  margin-bottom: 20px;
  color: #2c3e50;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.equipos-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.equipo-card {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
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

.estado-badge {
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.estado-badge.operativo {
  background-color: #d4edda;
  color: #155724;
}

.estado-badge.en_almacen,
.estado-badge.instalado {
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

.equipo-body p {
  margin: 5px 0;
  font-size: 14px;
}

.equipo-footer {
  margin-top: 15px;
  display: flex;
  justify-content: flex-end;
}

.btn-detalle {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 5px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}

.btn-detalle:hover {
  background-color: #2980b9;
}

.componentes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

/* Estilos para los modales */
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

.loading-message,
.error-message {
  padding: 20px;
  text-align: center;
}

.error-message {
  color: #e74c3c;
}

.componentes-computadora {
  display: grid;
  gap: 20px;
  margin-top: 20px;
}

.componente-item {
  padding: 15px;
  border: 1px solid #eee;
  border-radius: 8px;
}

.componente-item h3 {
  margin-top: 0;
  color: #3498db;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.detalle-componente p {
  margin: 8px 0;
}

/* Estilos específicos para el modal de detalles de componente */
.detalle-componente-completo {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.componente-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 15px;
  margin-bottom: 15px;
}

.componente-header h3 {
  margin: 0;
  font-size: 1.5rem;
  color: #2c3e50;
}

.componente-body {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.detalle-section {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 6px;
}

.detalle-section h4 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #3498db;
}

.specs-grid,
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
}

.spec-item,
.info-item {
  padding: 8px;
  background: white;
  border-radius: 4px;
  font-size: 14px;
}

.historial-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.historial-item {
  display: grid;
  grid-template-columns: 120px 1fr 150px;
  gap: 15px;
  padding: 10px;
  background: white;
  border-radius: 4px;
  font-size: 14px;
}

.historial-fecha {
  font-weight: 500;
}

.historial-desc {
  color: #555;
}

.historial-tecnico {
  text-align: right;
  color: #666;
  font-style: italic;
}

.componente-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.btn-editar {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-editar:hover {
  background-color: #2980b9;
}

.btn-eliminar {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-eliminar:hover {
  background-color: #c0392b;
}

.btn-link {
  background: none;
  border: none;
  color: #3498db;
  text-decoration: underline;
  cursor: pointer;
  padding: 0;
  margin-left: 5px;
  font-size: 13px;
}

.btn-link:hover {
  color: #2980b9;
}

/* Estilos para formularios */
.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background-color: white;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.btn-cancelar {
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-cancelar:hover {
  background-color: #5a6268;
}

.btn-guardar {
  background-color: #28a745;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-guardar:hover {
  background-color: #218838;
}

@media (max-width: 768px) {
  .filtros-container {
    flex-direction: column;
    gap: 10px;
  }

  .equipos-list {
    grid-template-columns: 1fr;
  }

  .componentes-grid {
    grid-template-columns: 1fr;
  }

  .modal-content {
    width: 95%;
    padding: 15px;
  }

  .specs-grid,
  .info-grid {
    grid-template-columns: 1fr;
  }

  .historial-item {
    grid-template-columns: 1fr;
    gap: 5px;
  }

  .componente-footer {
    flex-direction: column;
  }
}
</style>
