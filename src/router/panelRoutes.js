const panelRoutes = [
  {
    path: "/dashboard",
    name: "Dashboard",
    component: () => import("../views/DashboardView.vue"),
    meta: { requiresAuth: true }, // RUTA PROTEGIDA
  },
  // RUTAS MÓDULO EMPLEADOS / OPERADORES
  {
    path: "/employees/",
    name: "Employees",
    component: () => import("../views/pages/EmployeeView.vue"),
    meta: { requiresAuth: true },
  },
  // RUTAS DEL MÓDULO PQRS
  {
    path: "/pqrs",
    name: "Pqrs",
    component: () => import("../views/pages/PqrsView.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/pqrs/report",
    name: "PqrsReport",
    component: () => import("../views/pages/PqrsControlView.vue/index.js"),
    meta: { requiresAuth: true },
  },
  /****************************** */
  {
    path: "/clients",
    name: "Clients",
    component: () => import("../views/Clients/ClientsView.vue"),
    meta: { requiresAuth: true },
  },
];

export default panelRoutes;
