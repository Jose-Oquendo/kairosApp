import { defineStore } from 'pinia';
import api from '@/stores/axios'; // Importamos nuestra instancia configurada

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: localStorage.getItem('user') || null,
    token: localStorage.getItem('token') || null,
  }),

  actions: {
    async login(credentials) {
      try {
        // Axios ya sabe que es un POST y que debe enviar JSON
        const res = await api.post('/main/MainHome.php', { op: 'login', ...credentials });
        
        if(res.status == 200 && res.data.message == 'success') {
          this.token = res.data.payload.token;
          this.user = res.data.payload.user;

          localStorage.setItem('token', this.token);
          localStorage.setItem('user', JSON.stringify(this.user));
  
          location.href = '/dashboard'; // Redirige al dashboard después de iniciar sesión
        } else {
          alert(res.data.payload || 'Error al iniciar sesión');
          throw new Error(res.data.message || 'Error al iniciar sesión');
        }
      } catch (error) {
        // Axios lanza el error automáticamente si el status es != 2xx
        throw error.response?.data?.message || 'Error al iniciar sesión';
      }
    },
    async generatePassword(){
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
      let pwd = "";
      for (let i = 0; i < 10; i++) pwd += chars.charAt(Math.floor(Math.random() * chars.length));
      return pwd;
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }
});