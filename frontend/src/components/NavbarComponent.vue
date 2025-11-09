<template>
  <nav class="navbar navbar-expand-lg navbar-dark py-2 sticky-top">
    <div class="container-fluid">
      <div class="d-flex justify-content-between w-100 align-items-center">
        <div class="navbar-brand-container">
          <RouterLink :class="['navbar-brand', 'main-link']" :to="'/inicio'">
            <div class="brand-logo">
              <i class="fas fa-tasks"></i>
            </div>
            <span class="brand-text">Gestión Operativa</span>
          </RouterLink>
        </div>

        <div class="center-container" v-if="usuarioAutenticado">
          <div class="incidencias-container">
            <RouterLink
              class="btn btn-highlight pulse-animation"
              :to="'/nueva-incidencia'"
            >
              <i class="fas fa-plus-circle me-2"></i> Crear Incidencia
            </RouterLink>
            <RouterLink class="btn btn-translucent ms-2" :to="'/incidencias'">
              <i class="fas fa-list-alt me-2"></i> Ver Incidencias
            </RouterLink>
            <RouterLink
              v-if="
                tipoUsuario === 'Administrativo' || tipoUsuario === 'Técnico'
              "
              class="btn btn-translucent ms-2 btn-calendar"
              :to="'/calendario-incidencias'"
            >
              <i class="fas fa-calendar-alt me-2"></i> Calendario
            </RouterLink>
          </div>
        </div>

        <div class="right-container">
          <div
            class="config-menu me-3"
            v-if="
              (usuarioAutenticado && tipoUsuario === 'Administrativo') ||
              esTecnico
            "
          >
            <div class="dropdown">
              <button
                class="btn btn-glass dropdown-toggle"
                type="button"
                id="dropdownMenuButton"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i class="fas fa-cog me-1"></i> Administración
              </button>
              <ul
                class="dropdown-menu dropdown-menu-end"
                aria-labelledby="dropdownMenuButton"
              >
                <li
                  v-if="tipoUsuario === 'Administrativo'"
                  class="dropdown-header"
                >
                  Gestión de Personal
                </li>
                <li v-if="tipoUsuario === 'Administrativo'">
                  <RouterLink class="dropdown-item" :to="'/tecnicos'">
                    <i class="fas fa-users-gear me-2"></i> Técnicos
                  </RouterLink>
                </li>
                <li v-if="tipoUsuario === 'Administrativo'">
                  <RouterLink class="dropdown-item" :to="'/usuarios'">
                    <i class="fas fa-users me-2"></i> Usuarios
                  </RouterLink>
                </li>

                <li><hr class="dropdown-divider" /></li>
                <li class="dropdown-header">Gestión de Infraestructura</li>

                <li>
                  <RouterLink class="dropdown-item" :to="'/departamentos'">
                    <i class="fas fa-sitemap me-2"></i> Departamentos
                  </RouterLink>
                </li>
                <li>
                  <RouterLink class="dropdown-item" :to="'/edificios'">
                    <i class="fas fa-building me-2"></i> Edificios
                  </RouterLink>
                </li>
                <li>
                  <RouterLink class="dropdown-item" :to="'/aulas'">
                    <i class="fas fa-chalkboard-teacher me-2"></i> Aulas
                  </RouterLink>
                </li>
                <li>
                  <RouterLink class="dropdown-item" :to="'/equipos'">
                    <i class="fas fa-desktop me-2"></i> Equipos
                  </RouterLink>
                </li>
                <li>
                  <RouterLink class="dropdown-item" :to="'/inventario'">
                    <i class="fas fa-boxes-stacked me-2"></i> Inventario
                  </RouterLink>
                </li>
                <li>
                  <RouterLink class="dropdown-item" :to="'/solicitudes'">
                    <i class="fas fa-pen-to-square me-2"></i> Solicitudes
                  </RouterLink>
                </li>
                <li><hr class="dropdown-divider" /></li>
                <li>
                  <RouterLink
                    class="dropdown-item analytics-item"
                    :to="'/estadisticas'"
                  >
                    <i class="fas fa-chart-bar me-2"></i> Estadísticas
                  </RouterLink>
                </li>
                <li>
                  <RouterLink
                    class="dropdown-item analytics-item"
                    :to="'/problemas'"
                  >
                    <i class="fas fa-bug me-2"></i> Problemas
                  </RouterLink>
                </li>
              </ul>
            </div>
          </div>

          <div class="auth-container">
            <div v-if="usuarioAutenticado" class="user-info-container">
              <span
                class="user-type me-2"
                :class="'user-type-' + tipoUsuario.toLowerCase()"
              >
                {{ tipoUsuario }}
              </span>
              <button @click.prevent="cerrarSesion" class="btn btn-logout">
                <i class="fas fa-sign-out-alt me-1"></i> Salir
              </button>
            </div>
            <div v-else class="d-flex">
              <RouterLink class="btn btn-glass" to="/login">
                <i class="fas fa-sign-in-alt me-1"></i> Iniciar Sesión
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { computed } from "vue";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; 

const esTecnico = computed(() => tipoUsuario.value.toLowerCase() === "técnico");
const usuarioAutenticado = ref(false);
const tipoUsuario = ref("");
const auth = getAuth();
const db = getFirestore();
const router = useRouter();

onMounted(() => {
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      usuarioAutenticado.value = true;
      try {
        const usuariosRef = collection(db, "usuarios");
        const qUsuarios = query(usuariosRef, where("uid", "==", user.uid));
        const querySnapshotUsuarios = await getDocs(qUsuarios);

        if (!querySnapshotUsuarios.empty) {
          const userDoc = querySnapshotUsuarios.docs[0];
          console.log("Datos del usuario:", userDoc.data());
          tipoUsuario.value = userDoc.data().TipoUsuario;
        } else {
          const tecnicosRef = collection(db, "tecnicos");
          const qTecnicos = query(tecnicosRef, where("uid", "==", user.uid));
          const querySnapshotTecnicos = await getDocs(qTecnicos);

          if (!querySnapshotTecnicos.empty) {
            const tecnicoDoc = querySnapshotTecnicos.docs[0];
            console.log("Datos del técnico:", tecnicoDoc.data());
            tipoUsuario.value = "Técnico"; 
          } else {
            console.log(
              "No se encontró ningún documento con el UID proporcionado en usuarios ni en técnicos."
            );
          }
        }
      } catch (error) {
        console.error(
          "Error al obtener el documento del usuario/técnico:",
          error
        );
      }
    } else {
      usuarioAutenticado.value = false;
      tipoUsuario.value = "";
    }
  });

  if (typeof bootstrap !== "undefined") {
    const dropdownElementList = document.querySelectorAll(".dropdown-toggle");
    const dropdownList = [...dropdownElementList].map(
      (dropdownToggleEl) => new bootstrap.Dropdown(dropdownToggleEl)
    );
  }
});

const cerrarSesion = async () => {
  try {
    await signOut(auth);
    router.push("/bienvenida");
  } catch (error) {
    console.log("Error al cerrar sesión", error);
  }
};

const mostrarAlertaLogin = () => {
  alert("Debe iniciar sesión para acceder a esta funcionalidad");
  router.push("/validacion");
};
</script>

<style scoped>
.navbar {
  background: linear-gradient(120deg, #4361ee 0%, #3a0ca3 100%);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  z-index: 1000;
}

.navbar:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.navbar-brand-container {
  display: flex;
  align-items: center;
}
.btn-calendar {
  background-color: rgba(79, 70, 229, 0.25);
  color: white;
  border-radius: 50px;
  padding: 8px 20px;
  transition: all 0.3s;
  border: 1px solid rgba(79, 70, 229, 0.3);
}

.btn-calendar:hover {
  background-color: rgba(79, 70, 229, 0.35);
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(79, 70, 229, 0.2);
  color: white;
}
.main-link {
  display: flex;
  align-items: center;
  color: white;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.3s;
}

.main-link:hover {
  transform: translateY(-1px);
}

.brand-logo {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 35px;
  height: 35px;
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  margin-right: 10px;
  font-size: 1.2rem;
  color: white;
  transition: all 0.3s;
}

.main-link:hover .brand-logo {
  background-color: rgba(255, 255, 255, 0.25);
  transform: rotate(10deg);
}

.brand-text {
  font-size: 1.2rem;
  letter-spacing: 0.5px;
  color: white;
}

/* Contenedor central */
.center-container {
  display: flex;
  justify-content: center;
  flex: 1;
}

/* Botones de incidencias */
.incidencias-container {
  display: flex;
  justify-content: center;
}

/* Botón destacado para crear incidencias con animación */
.btn-highlight {
  background-color: #10b981;
  color: #fff;
  font-weight: 600;
  padding: 8px 20px;
  border-radius: 50px;
  box-shadow: 0 4px 10px rgba(10, 154, 100, 0.3);
  transition: all 0.3s ease;
  border: none;
}

.btn-highlight:hover {
  background-color: #059669;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(10, 154, 100, 0.4);
}

/* Animación de pulso */
@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(16, 185, 129, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
  }
}

.pulse-animation {
  animation: pulse 2s infinite;
}

/* Botón translúcido */
.btn-translucent {
  background-color: rgba(255, 255, 255, 0.15);
  color: white;
  border: none;
  border-radius: 50px;
  padding: 8px 20px;
  transition: all 0.3s;
}

.btn-translucent:hover {
  background-color: rgba(255, 255, 255, 0.25);
  color: white;
}

/* Botón de vidrio (efecto cristal) */
.btn-glass {
  background-color: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 8px;
  padding: 8px 15px;
  transition: all 0.3s;
}

.btn-glass:hover {
  background-color: rgba(255, 255, 255, 0.25);
  color: white;
}

/* Botón de cerrar sesión */
.btn-logout {
  background-color: rgba(220, 38, 38, 0.1);
  color: white;
  border: 1px solid rgba(220, 38, 38, 0.3);
  border-radius: 8px;
  padding: 6px 12px;
  transition: all 0.3s;
}

.btn-logout:hover {
  background-color: rgba(220, 38, 38, 0.2);
  border-color: rgba(220, 38, 38, 0.4);
}

/* Dropdown de configuración */
.dropdown-menu {
  padding: 12px;
  border: none;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  background-color: #ffffff;
  min-width: 230px;
  animation: dropdown-fade 0.2s ease-in-out;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

@keyframes dropdown-fade {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-header {
  color: #6b7280;
  font-weight: 600;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 8px 15px;
}

.dropdown-item {
  padding: 8px 15px;
  border-radius: 8px;
  margin-bottom: 2px;
  transition: all 0.2s;
  font-weight: 500;
}

.dropdown-item:hover {
  background-color: #f3f4f6;
  transform: translateX(2px);
}

.dropdown-item i {
  color: #4338ca;
  width: 18px;
  text-align: center;
}

.dropdown-divider {
  margin: 8px 0;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

/* Elemento de analíticas destacado */
.analytics-item {
  background-color: rgba(79, 70, 229, 0.1);
  color: #4338ca;
}

.analytics-item:hover {
  background-color: rgba(79, 70, 229, 0.15);
}

.analytics-item i {
  color: #4338ca;
}

/* Información de usuario */
.user-info-container {
  display: flex;
  align-items: center;
}

.user-type {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 600;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
}

.user-type-administrativo {
  background-color: rgba(99, 102, 241, 0.2);
}

.user-type-profesor {
  background-color: rgba(16, 185, 129, 0.2);
}

.user-type-estudiante {
  background-color: rgba(245, 158, 11, 0.2);
}

.user-type-secretaria {
  background-color: rgba(236, 72, 153, 0.2);
}

.user-type-técnico {
  background-color: rgba(37, 99, 235, 0.2);
}

/* Responsive adjustments */
@media (max-width: 992px) {
  .navbar > .container-fluid > div {
    flex-wrap: wrap;
  }

  .navbar-brand-container {
    flex-basis: 100%;
    justify-content: center;
    margin-bottom: 10px;
  }

  .center-container {
    order: 3;
    flex-basis: 100%;
    margin-top: 10px;
  }

  .right-container {
    order: 2;
    display: flex;
    justify-content: center;
    width: 100%;
  }
}

@media (max-width: 768px) {
  .navbar-brand-container,
  .center-container,
  .right-container,
  .auth-container,
  .config-menu {
    width: 100%;
    justify-content: center;
    margin: 5px 0;
    text-align: center;
  }

  .right-container {
    flex-direction: column;
    align-items: center;
  }

  .config-menu {
    margin-right: 0 !important;
    margin-bottom: 10px;
  }

  .incidencias-container {
    flex-direction: column;
    gap: 10px;
    width: 100%;
  }

  .btn-translucent.ms-2 {
    margin-left: 0 !important;
  }

  .btn-highlight,
  .btn-translucent {
    width: 100%;
  }
}
</style>
