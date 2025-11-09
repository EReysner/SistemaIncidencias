<template>
  <div class="container-fluid">
    <div class="row min-vh-100">
      <div class="col-md-6 col-lg-7 d-none d-md-flex bg-primary p-0">
        <div
          class="brand-container d-flex flex-column justify-content-center align-items-center text-white text-center w-100 p-4"
        >
          <div class="logo-badge mb-4">
            <i class="fas fa-tools fa-3x"></i>
          </div>
          <h2 class="fw-bold mb-3">Sistema de Gestión de Incidencias</h2>
          <p class="lead mb-5 px-5">
            Accede a tu panel para gestionar y resolver incidencias de manera
            eficiente
          </p>

          <div class="position-absolute top-0 start-0 translate-middle">
            <div
              class="bg-white rounded-circle opacity-10"
              style="width: 300px; height: 300px"
            ></div>
          </div>
          <div class="position-absolute bottom-0 end-0 translate-middle">
            <div
              class="bg-white rounded-circle opacity-10"
              style="width: 400px; height: 400px"
            ></div>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-5 bg-white">
        <div
          class="login-wrapper d-flex flex-column justify-content-center h-100 p-4 p-md-5"
        >
          <div class="d-flex d-md-none justify-content-center mb-4">
            <div
              class="d-flex align-items-center justify-content-center bg-primary bg-opacity-10 rounded-3"
              style="width: 60px; height: 60px"
            >
              <i class="fas fa-tools text-primary fa-2x"></i>
            </div>
          </div>

          <h1 class="fw-bold mb-2 text-center text-md-start">Iniciar Sesión</h1>

          <form @submit.prevent="entradaUsuario">
            <div class="form-floating mb-3">
              <input
                type="email"
                class="form-control"
                id="correo"
                placeholder="nombre@ejemplo.com"
                v-model="correo"
                required
              />
              <label for="correo">
                <i class="fas fa-envelope me-2 text-primary"></i>Correo
                electrónico
              </label>
            </div>

            <div class="form-floating mb-3 position-relative">
              <input
                :type="mostrarClave ? 'text' : 'password'"
                class="form-control"
                id="clave"
                placeholder="Contraseña"
                v-model="clave"
                required
              />
              <label for="clave">
                <i class="fas fa-lock me-2 text-primary"></i>Contraseña
              </label>
              <button
                type="button"
                class="btn position-absolute top-50 end-0 translate-middle-y bg-transparent border-0 text-muted"
                @click="mostrarClave = !mostrarClave"
                style="z-index: 5"
              >
                <i
                  :class="mostrarClave ? 'fas fa-eye-slash' : 'fas fa-eye'"
                ></i>
              </button>
            </div>

            <div
              v-if="error"
              class="alert alert-danger d-flex align-items-center mb-3"
              role="alert"
            >
              <i class="fas fa-exclamation-circle me-2"></i>
              <div>{{ error }}</div>
            </div>

            <button type="submit" class="btn btn-primary w-100 py-3 mb-3">
              <span>Iniciar Sesión</span>
              <i class="fas fa-arrow-right ms-2"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import "../firebase/config.js";

const correo = ref("");
const clave = ref("");
const error = ref("");
const mostrarClave = ref(false);
const router = useRouter();

const entradaUsuario = async () => {
  error.value = "";
  try {
    const auth = getAuth();
    await signInWithEmailAndPassword(auth, correo.value, clave.value);
    router.push({ name: "Incidencias" });
  } catch (err: any) {
    switch (err.code) {
      case "auth/user-not-found":
        error.value = "Usuario no encontrado";
        break;
      case "auth/wrong-password":
        error.value = "Contraseña incorrecta";
        break;
      default:
        error.value = "Ocurrió un error al iniciar sesión";
        console.log(err);
        break;
    }
  }
};
</script>

<style scoped>
:root {
  --bs-primary: #4361ee;
  --bs-primary-rgb: 67, 97, 238;
}

.opacity-10 {
  opacity: 0.1;
}

.bg-primary {
  background: linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%) !important;
}

.logo-badge {
  width: 90px;
  height: 90px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-primary {
  transition: all 0.3s ease;
  background-color: var(--bs-primary);
  border-color: var(--bs-primary);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(var(--bs-primary-rgb), 0.4);
}

@keyframes float {
  0% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(15px, -15px);
  }
  100% {
    transform: translate(0, 0);
  }
}

.position-absolute {
  animation: float 8s ease-in-out infinite;
}

.form-floating > .form-control:focus ~ label,
.form-floating > .form-control:not(:placeholder-shown) ~ label {
  color: var(--bs-primary);
  opacity: 0.8;
}

.form-control:focus {
  border-color: var(--bs-primary);
  box-shadow: 0 0 0 0.25rem rgba(var(--bs-primary-rgb), 0.25);
}

@media (max-width: 767.98px) {
  .login-wrapper {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }
}
</style>
