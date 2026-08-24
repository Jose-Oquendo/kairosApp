import axios from "axios";
import { useAuthStore } from "@/stores/auth";

const api = axios.create({
  baseURL: "http://localhost/appoq/kairos/api/src/", // Cambia esto por la URL de tu servidor
});

// INTERCEPTOR DE PETICIÓN: Añade el token automáticamente si existe
api.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore();
    if (authStore.isLoggedIn) {
      config.headers.Authorization = `Bearer ${authStore.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// INTERCEPTOR DE RESPUESTA: Maneja errores globales (ej: token expirado)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const authStore = useAuthStore();
    if (error.response && error.response.status === 401) {
      // Si el servidor responde 401, el token no sirve
      authStore.logout();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default api;
