<template>
  <div class="estadisticas-container">
    <h1 class="title">Estadísticas del Sistema</h1>

    <div class="loading-container" v-if="loading">
      <div class="spinner"></div>
      <p>Cargando estadísticas...</p>
    </div>

    <div v-else class="dashboard">
      <div class="summary-cards">
        <div class="card">
          <div class="card-icon">
            <i class="fas fa-tasks"></i>
          </div>
          <div class="card-content">
            <h3>Total Incidencias</h3>
            <p class="card-value">{{ stats.totalOrdenes }}</p>
          </div>
        </div>

        <div class="card">
          <div class="card-icon green">
            <i class="fas fa-check-circle"></i>
          </div>
          <div class="card-content">
            <h3>Incidencias Completadas</h3>
            <p class="card-value">{{ stats.ordenesCompletadas }}</p>
          </div>
        </div>

        <div class="card">
          <div class="card-icon yellow">
            <i class="fas fa-clock"></i>
          </div>
          <div class="card-content">
            <h3>Incidencias Pendientes</h3>
            <p class="card-value">{{ stats.ordenesPendientes }}</p>
          </div>
        </div>

        <div class="card">
          <div class="card-icon blue">
            <i class="fas fa-users"></i>
          </div>
          <div class="card-content">
            <h3>Total Usuarios</h3>
            <p class="card-value">{{ stats.totalUsuarios }}</p>
          </div>
        </div>
      </div>

      <div class="chart-wrapper">
        <h2>Incidencias por Estado</h2>
        <canvas ref="incidenciasChart"></canvas>
      </div>

      <div class="charts-container">
        <div class="chart-wrapper"></div>

        <div class="chart-wrapper">
          <h2>Incidencias por mes</h2>
          <canvas ref="timelineChart"></canvas>
        </div>
      </div>

      <div class="performance-table">
        <h2>Rendimiento por Técnico</h2>
        <table>
          <thead>
            <tr>
              <th>Técnico</th>
              <th>Órdenes Asignadas</th>
              <th>Órdenes Completadas</th>
              <th>Tiempo Promedio (hrs)</th>
              <th>Satisfacción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="tecnico in stats.rendimientoTecnicos" :key="tecnico.id">
              <td>{{ tecnico.nombre }}</td>
              <td>{{ tecnico.ordenesAsignadas }}</td>
              <td>{{ tecnico.ordenesCompletadas }}</td>
              <td>{{ tecnico.tiempoPromedio.toFixed(1) }}</td>
              <td>
                <div class="stars">
                  <i
                    v-for="n in 5"
                    :key="n"
                    :class="[
                      'fas',
                      n <= tecnico.satisfaccion ? 'fa-star' : 'fa-star-o',
                    ]"
                  ></i>
                  {{ tecnico.satisfaccion.toFixed(1) }}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="additional-stats">
        <div class="stat-box">
          <h3>Tiempo Promedio de Resolución</h3>
          <p class="stat-value">
            {{ stats.tiempoPromedioResolucion.toFixed(1) }} horas
          </p>
        </div>

        <div class="stat-box">
          <h3>Satisfacción del Cliente</h3>
          <div class="satisfaction">
            <div
              class="progress-bar"
              :style="{ width: stats.satisfaccionPromedio * 20 + '%' }"
            ></div>
            <span>{{ stats.satisfaccionPromedio.toFixed(1) }} / 5</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

export default {
  name: "EstadisticasComponent",
  data() {
    return {
      loading: true,
      stats: {
        totalOrdenes: 0,
        ordenesCompletadas: 0,
        ordenesPendientes: 0,
        totalUsuarios: 0,
        tiempoPromedioResolucion: 0,
        satisfaccionPromedio: 0,
        rendimientoTecnicos: [],
        distribucionEstados: {},
        ordenesPorMes: {},
        incidenciasPorEstado: {
          Pendiente: 0,
          "En proceso": 0,
          Completada: 0,
        },
      },
      charts: {
        ordenesChart: null,
        timelineChart: null,
        incidenciasChart: null,
      },
    };
  },
  mounted() {
    this.cargarEstadisticas();
  },
  methods: {
    async cargarEstadisticas() {
      try {
        this.loading = true;
        await new Promise((resolve) => setTimeout(resolve, 1000));

        this.stats = {
          totalOrdenes: 254,
          ordenesCompletadas: 187,
          ordenesPendientes: 67,
          totalUsuarios: 42,
          tiempoPromedioResolucion: 8.5,
          satisfaccionPromedio: 4.2,
          rendimientoTecnicos: [
            {
              id: 1,
              nombre: "Carlos Pérez",
              ordenesAsignadas: 45,
              ordenesCompletadas: 39,
              tiempoPromedio: 7.2,
              satisfaccion: 4.5,
            },
            {
              id: 2,
              nombre: "Ana Ramírez",
              ordenesAsignadas: 52,
              ordenesCompletadas: 48,
              tiempoPromedio: 6.8,
              satisfaccion: 4.7,
            },
            {
              id: 3,
              nombre: "Roberto Sánchez",
              ordenesAsignadas: 38,
              ordenesCompletadas: 32,
              tiempoPromedio: 9.1,
              satisfaccion: 3.9,
            },
            {
              id: 4,
              nombre: "Marta González",
              ordenesAsignadas: 42,
              ordenesCompletadas: 35,
              tiempoPromedio: 8.5,
              satisfaccion: 4.1,
            },
          ],
          distribucionEstados: {
            Completada: 187,
            "En proceso": 42,
            Pendiente: 18,
            Cancelada: 7,
          },
          incidenciasPorEstado: {
            Pendiente: 18,
            "En proceso": 42,
            Completada: 187,
          },
          ordenesPorMes: {
            Enero: 18,
            Febrero: 22,
            Marzo: 29,
            Abril: 35,
            Mayo: 28,
            Junio: 32,
            Julio: 40,
            Agosto: 25,
            Septiembre: 23,
            Octubre: 19,
            Noviembre: 0,
            Diciembre: 0,
          },
        };

        this.loading = false;
        this.$nextTick(() => {
          this.crearGraficos();
        });
      } catch (error) {
        console.error("Error al cargar estadísticas:", error);
        this.loading = false;
      }
    },

    crearGraficos() {
      if (this.charts.incidenciasChart) {
        this.charts.incidenciasChart.destroy();
      }

      const ctxIncidencias = this.$refs.incidenciasChart.getContext("2d");
      this.charts.incidenciasChart = new Chart(ctxIncidencias, {
        type: "bar",
        data: {
          labels: Object.keys(this.stats.incidenciasPorEstado),
          datasets: [
            {
              label: "Número de Incidencias",
              data: Object.values(this.stats.incidenciasPorEstado),
              backgroundColor: [
                "#2196F3", 
                "#FFA726", 
                "#4CAF50", 
              ],
              borderColor: [
                "#1976D2",
                "#FB8C00",
                "#388E3C",
              ],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                display: true,
              },
              ticks: {
                precision: 0,
              },
            },
            x: {
              grid: {
                display: false,
              },
            },
          },
          plugins: {
            legend: {
              display: false,
            },
            tooltip: {
              callbacks: {
                label: function (context) {
                  return `Incidencias: ${context.raw}`;
                },
              },
            },
          },
        },
      });

      if (this.charts.ordenesChart) {
        this.charts.ordenesChart.destroy();
      }

      const ctxOrdenes = this.$refs.ordenesChart.getContext("2d");
      this.charts.ordenesChart = new Chart(ctxOrdenes, {
        type: "doughnut",
        data: {
          labels: Object.keys(this.stats.distribucionEstados),
          datasets: [
            {
              data: Object.values(this.stats.distribucionEstados),
              backgroundColor: [
                "#4CAF50",
                "#FFA726", 
                "#2196F3", 
                "#F44336",
              ],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: "right",
            },
            tooltip: {
              callbacks: {
                label: function (context) {
                  const label = context.label || "";
                  const value = context.raw || 0;
                  const total = context.chart.data.datasets[0].data.reduce(
                    (a, b) => a + b,
                    0
                  );
                  const percentage = Math.round((value / total) * 100);
                  return `${label}: ${value} (${percentage}%)`;
                },
              },
            },
          },
        },
      });

      if (this.charts.timelineChart) {
        this.charts.timelineChart.destroy();
      }

      const ctxTimeline = this.$refs.timelineChart.getContext("2d");
      this.charts.timelineChart = new Chart(ctxTimeline, {
        type: "line",
        data: {
          labels: Object.keys(this.stats.ordenesPorMes),
          datasets: [
            {
              label: "Órdenes",
              data: Object.values(this.stats.ordenesPorMes),
              borderColor: "#3f51b5",
              backgroundColor: "rgba(63, 81, 181, 0.2)",
              tension: 0.3,
              fill: true,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                display: true,
              },
              ticks: {
                precision: 0,
              },
            },
            x: {
              grid: {
                display: false,
              },
            },
          },
          plugins: {
            legend: {
              display: false,
            },
          },
        },
      });
    },
  },
};
</script>

<style scoped>
.estadisticas-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.title {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-weight: 500;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
}

.spinner {
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  border-top: 4px solid #3498db;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.dashboard {
  display: grid;
  grid-gap: 20px;
}

.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.chart-wrapper {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.chart-wrapper h2 {
  margin-top: 0;
  font-size: 18px;
  color: #444;
  margin-bottom: 15px;
}

.card {
  background-color: white;
  border-radius: 8px;
  padding: 15px;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.card-icon {
  background-color: #673ab7;
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  font-size: 20px;
}

.card-icon.green {
  background-color: #4caf50;
}

.card-icon.yellow {
  background-color: #ffa726;
}

.card-icon.blue {
  background-color: #2196f3;
}

.card-content h3 {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.card-value {
  font-size: 24px;
  font-weight: bold;
  margin: 5px 0 0 0;
  color: #333;
}

.performance-table {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow-x: auto;
}

.performance-table h2 {
  margin-top: 0;
  font-size: 18px;
  color: #444;
  margin-bottom: 15px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

th {
  font-weight: 600;
  color: #666;
  background-color: #f9f9f9;
}

.stars {
  color: #ffc107;
}

.additional-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.stat-box {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.stat-box h3 {
  margin-top: 0;
  font-size: 16px;
  color: #666;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  margin: 10px 0 0 0;
  color: #333;
}

.satisfaction {
  margin-top: 10px;
  position: relative;
  height: 30px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar {
  position: absolute;
  height: 100%;
  background: linear-gradient(to right, #ff9800, #4caf50);
}

.satisfaction span {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #333;
  font-weight: bold;
}

@media (max-width: 768px) {
  .charts-container {
    grid-template-columns: 1fr;
  }

  .summary-cards {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
}
</style>
