import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import webRoutes from "./webRoutes";
import panelRoutes from "./panelRoutes";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...webRoutes, ...panelRoutes],
});

// router/index.js
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);

  if (requiresAuth && !authStore.isLoggedIn) {
    next("/login");
  } else {
    next();
  }
});

export default router;
