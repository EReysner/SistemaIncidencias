<template>
  <div>
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div
            class="card border-0 shadow-lg position-relative overflow-hidden"
          >
            <div
              class="position-absolute bg-primary rounded-circle opacity-10"
              style="width: 200px; height: 200px; top: -100px; left: -100px"
            ></div>
            <div
              class="position-absolute bg-info rounded-circle opacity-10"
              style="width: 250px; height: 250px; bottom: -125px; right: -125px"
            ></div>

            <div class="card-body p-md-5 p-4 text-center">
              <h1 class="display-5 fw-bold text-gradient mb-2">
                Sistema de Gestión de Incidencias
              </h1>
              <div
                class="mx-auto my-3 bg-gradient-primary opacity-75 rounded-pill"
                style="height: 5px; width: 80px"
              ></div>
              <p class="lead text-muted mb-4">
                Plataforma integrada para reportar, asignar y resolver
                incidencias técnicas de manera eficiente.
              </p>

              <button
                @click="irALogin"
                class="btn btn-primary btn-lg px-4 py-3 shadow-sm"
              >
                <i class="fas fa-sign-in-alt me-2"></i> Acceder al Sistema
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

const irALogin = () => {
  router.push({ name: "login" });
};
</script>

<style>
:root {
  --bs-primary: #4361ee;
  --bs-info: #48cae4;
}

.text-gradient {
  background: linear-gradient(90deg, var(--bs-primary), #6979f8);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bg-gradient-primary {
  background: linear-gradient(90deg, var(--bs-primary), var(--bs-info));
}

.opacity-10 {
  opacity: 0.1;
}

.btn-primary {
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.btn-primary::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 300%;
  height: 300%;
  background: rgba(255, 255, 255, 0.15);
  transition: all 0.75s ease;
  border-radius: 50%;
  z-index: 0;
  transform: translate(-50%, -50%) scale(0);
}

.btn-primary:hover::before {
  transform: translate(-50%, -50%) scale(1);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(67, 97, 238, 0.2) !important;
  z-index: 1;
}
</style>
