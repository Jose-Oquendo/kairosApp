import { defineStore } from "pinia";
import api from "@/stores/axios"; // Importamos nuestra instancia configurada
import hashPasswordNative from "@/stores/utils";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token") || "",
    user: JSON.parse(localStorage.getItem("user")) || null,
    role: localStorage.getItem("role") || "",
    loading: false,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
  },
  actions: {
    async handleLogin(credentials) {
      this.loading = true;

      try {
        console.log(await hashPasswordNative(credentials.password));
        const res = await api.post("/main/MainHome.php", {
          op: "login",
          email: credentials.email,
          password: await hashPasswordNative(credentials.password),
        });

        if (res.status == 200 && res.data.message == "success") {
          this.token = res.data.payload.token;
          this.user = res.data.payload.user;
          this.role = res.data.payload.role;

          localStorage.setItem("token", this.token);
          localStorage.setItem("user", JSON.stringify(this.user));
          localStorage.setItem("role", this.role);
          api.defaults.headers.common["Authorization"] = `Bearer ${this.token}`;
        } else {
          alert(res.data.payload || "Error al iniciar sesión");
          throw new Error(res.data.message || "Error al iniciar sesión");
        }
      } catch (error) {
        this.user = null;
        // Axios lanza el error automáticamente si el status es != 2xx
        throw error.response?.data?.message || "Error al iniciar sesión";
      } finally {
        this.loading = false;
      }
    },
    async generatePassword() {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
      let pwd = "";
      for (let i = 0; i < 10; i++) pwd += chars.charAt(Math.floor(Math.random() * chars.length));
      return pwd;
    },
    async handleLogout() {
      const res = await api.post("/main/MainHome.php", {
        op: "logout",
        email: this.user.email,
      });
      if (res.status == 200 && res.data.message == "success") {
        this.token = "";
        this.user = null;
        this.loading = false;

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        delete api.defaults.headers.common["Authorization"];
      } else {
        console.error(res || "Error al cerrar sesión");
        throw new Error(res.data.message || "Error al cerrar sesión");
      }
    },
  },
});
