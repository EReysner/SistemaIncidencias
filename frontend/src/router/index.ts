import { createRouter, createWebHistory } from "vue-router";
import { getAuth, onAuthStateChanged } from "firebase/auth"; // Importa Firebase Auth
import DepartamentoView from "../views/DepartamentoView.vue";
import EdificioView from "../views/EdificioView.vue";
import AulaView from "../views/AulaView.vue";
import UsuarioView from "../views/UsuarioView.vue";
import TecnicoView from "../views/TecnicoView.vue";
import EquipoView from "../views/EquipoView.vue";
import IncidenciaView from "../views/IncidenciaView.vue";
import SolicitudView from "../views/SolicitudView.vue";
import BienvenidaView from "@/views/BienvenidaView.vue";
import LoginView from "@/views/LoginView.vue";
import MainView from "@/views/MainView.vue";
import IncidenciaForm from "@/components/IncidenciaForm.vue";
import InventarioView from "@/views/InventarioView.vue";
import CalendarioIncidenciasView from "@/views/CalendarioIncidenciasView.vue";
import EstadisticasView from "@/views/EstadisticasView.vue";
import ProblemaView from "@/views/ProblemaView.vue";
import ProblemaForm from "@/components/ProblemaForm.vue";
const routes = [
  {
    path: "/",
    name: "Home",
    component: BienvenidaView,
    meta: { requiresGuest: true }, 
  },
  {
    path: "/login",
    name: "login",
    component: LoginView,
    meta: { requiresGuest: true },
  },
  {
    path: "/main",
    name: "Main",
    component: MainView,
    meta: { requiresAuth: true }, 
  },
  {
    path: "/departamentos",
    name: "Departamentos",
    component: DepartamentoView,
    meta: { requiresAuth: true },
  },
  {
    path: "/estadisticas",
    name: "Estadisticas",
    component: EstadisticasView,
    meta: { requiresAuth: true },
  },
  {
    path: "/edificios",
    name: "Edificios",
    component: EdificioView,
    meta: { requiresAuth: true },
  },
  {
    path: "/aulas",
    name: "Aulas",
    component: AulaView,
    meta: { requiresAuth: true },
  },
  {
    path: "/calendario-incidencias",
    name: "calendario-incidencias",
    component: CalendarioIncidenciasView,
    meta: { requiresAuth: true },
  },
  {
    path: "/usuarios",
    name: "Usuarios",
    component: UsuarioView,
    meta: { requiresAuth: true },
  },
  {
    path: "/tecnicos",
    name: "Tecnicos",
    component: TecnicoView,
    meta: { requiresAuth: true },
  },
  {
    path: "/equipos",
    name: "Equipos",
    component: EquipoView,
    meta: { requiresAuth: true },
  },
  {
    path: "/inventario",
    name: "Inventario",
    component: InventarioView,
    meta: { requiresAuth: true },
  },
  {
    path: "/incidencias",
    name: "Incidencias",
    component: IncidenciaView,
    meta: { requiresAuth: true },
  },
  {
    path: "/solicitudes",
    name: "Solicitudes",
    component: SolicitudView,
    meta: { requiresAuth: true },
  },
  {
    path: "/nueva-incidencia",
    name: "nueva-incidencia",
    component: IncidenciaForm,
    meta: { requiresAuth: true },
  },
  {
    path: "/problemas",
    name: "Problemas",
    component: ProblemaView,
    meta: { requiresAuth: true },
  },
  {
    path: "/nuevo-problema",
    name: "nuevo-problema",
    component: ProblemaForm,
    meta: { requiresAuth: true },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = getAuth();

  onAuthStateChanged(auth, (user) => {
    if (to.meta.requiresAuth && !user) {
      next("/login"); 
    } else if (to.meta.requiresGuest && user) {
      next("/incidencias"); 
    } else {
      next(); 
    }
  });
});

export default router;
