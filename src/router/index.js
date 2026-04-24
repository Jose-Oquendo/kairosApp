import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { requiresGuest: true } // Solo para quienes NO están logueados
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: { requiresAuth: true } // RUTA PROTEGIDA
    },
    // RUTAS MÓDULO EMPLEADOS / OPERADORES
    {
      path: '/employees/list',
      name: 'employees-list',
      component: () => import('../views/Employees/EmployeesListView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/employees/create',
      name: 'employees-create',
      component: () => import('../views/Employees/EmployeesCreateView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/employees/:id',
      name: 'employees-detail',
      component: () => import('../views/Employees/EmployeesDetailView.vue'),
      meta: { requiresAuth: true },
      props: true
    },
    // RUTA MÓDULO CLIENTES (CRM)
    {
      path: '/clients',
      name: 'clients',
      component: () => import('../views/Clients/ClientsView.vue'),
      meta: { requiresAuth: true }
    },
    // RUTAS DEL MÓDULO PQRS
    {
      path: '/pqrs/list',
      name: 'pqrs-list',
      component: () => import('../views/Pqrs/PqrsListView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/pqrs/create',
      name: 'pqrs-create',
      component: () => import('../views/Pqrs/PqrsCreateView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/pqrs/:id',
      name: 'pqrs-detail',
      component: () => import('../views/Pqrs/PqrsDetailView.vue'),
      meta: { requiresAuth: true },
      props: true
    }
  ],
})

// router/index.js
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

  if (requiresAuth && !authStore.token) {
    next('/login');
  } else {
    next();
  }
});

export default router
