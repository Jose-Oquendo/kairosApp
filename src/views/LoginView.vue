<script setup>
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const email = ref('');
const password = ref('');
const errorMsg = ref('');

const handleSubmit = async () => {
  try {
    errorMsg.value = '';
    await authStore.handleLogin({ email: email.value, password: password.value });
    if (authStore.isLoggedIn) {
      router.push('/dashboard'); // Redirigir al éxito
    } else {
      errorMsg.value = 'Credenciales inválidas'; // Mostrar mensaje de error si no se inicia sesión correctamente
    }
  } catch (err) {
    errorMsg.value = err; // Mostrar el error que viene del store/axios
  }
};
</script>

<template>
  <div class="container-fluid login-container">
    <form @submit.prevent="handleSubmit" class="login-card">
      <h2>Iniciar Sesión</h2>
      <div v-if="errorMsg" class="error">{{ errorMsg }}</div>

      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Contraseña" required />

      <button type="submit">Entrar</button>
    </form>
  </div>
</template>

<style scoped>
.login-container { display: flex; justify-content: center; align-items: center; height: 90dvh; color: #ccc;}
.login-card { display: flex; flex-direction: column; gap: 1rem; width: 300px; padding: 2rem; border-radius: 8px; background: rgb(8 12 20 / 54%); }
.error { color: red; font-size: 0.8rem; }
input { padding: 8px; border-radius: 4px; border: 1px solid #ccc; }
button { padding: 10px; background: #42b883; color: white; border: none; cursor: pointer; }

.login-container {
    position: relative;
    background-color: #0f172a; /* Tu color de fondo base */
    overflow: hidden;
    color: white;
    background-image: linear-gradient(rgb(255 255 255 / 3%) 1px, #00000000 1px), linear-gradient(90deg, rgb(12 19 36) 1px, #00000000 1px);
    background-size: 30px 30px; /* Tamaño de la cuadrícula */
    animation: moveGrid 20s linear infinite;
}

/* El "brillo" o línea que cruza el contenedor */
.login-container::before {
    content: "";
    position: absolute;
    top: -100%;
    left: 0;
    width: 100%;
    height: 60%;
    background: linear-gradient(
        transparent,
        rgba(0, 210, 255, 0.08), /* Color de la línea de escaneo (puedes bajar la opacidad) */
        transparent
    );
    transition: 0.5s;
    animation: scanline 8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    z-index: 0;
}

/* Aseguramos que el contenido esté por encima del fondo animado */
.login-container * {
    position: relative;
    z-index: 1;
}

/* Animación de la cuadrícula de fondo */
@keyframes moveGrid {
    from { background-position: 0 0; }
    to { background-position: 30px 30px; }
}

/* Animación de la línea de escaneo vertical */
@keyframes scanline {
    0% { top: -100%; }
    100% { top: 100%; }
}

</style>
