<script setup>
import { onMounted, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useEmployeesStore } from '@/stores/Controllers/employees';

const router = useRouter();
const employeesStore = useEmployeesStore();
const searchQuery = ref('');

onMounted(() => {
  employeesStore.fetchEmployees();
});

const filteredEmployees = computed(() => {
  return employeesStore.data_employees.filter(emp => {
    return emp.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
           emp.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
           emp.role.toLowerCase().includes(searchQuery.value.toLowerCase());
  });
});

const getStatusBadge = (status) => {
  const mapping = {
    'Activo': 'status-success',
    'Inactivo': 'status-danger',
    'Vacaciones': 'status-warning'
  };
  return mapping[status] || 'status-neutral';
};

const goToDetail = (id) => {
  router.push(`/employees/${id}`);
};
</script>

<template>
  <div class="employees-container">
    <header class="page-header">
      <div class="title-section">
        <h1 class="page-title">Gestión de Operadores y Rendimiento</h1>
        <p class="page-subtitle">Personal activo del Call Center. Evalúa sus métricas laborales y administra usuarios.</p>
      </div>
      <div class="action-section">
        <button class="btn-primary" @click="router.push('/employees/create')">+ Registrar Empleado</button>
      </div>
    </header>

    <!-- Estado de Carga / Hub de Métricas Globales -->
    <div v-if="employeesStore.isLoading" class="loader-box">
      <div class="spinner"></div>
      <p>Cargando información del Staff...</p>
    </div>

    <template v-else>
      <!-- KPIs Globales -->
      <section class="global-kpis">
        <div class="kpi-card">
          <div class="kpi-icon bg-blue">👥</div>
          <div class="kpi-val">
            <span class="label">Total Operadores</span>
            <span class="value">{{ employeesStore.global_stats.totalEmployees }}</span>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon bg-green">🟢</div>
          <div class="kpi-val">
            <span class="label">En Línea Ahora</span>
            <span class="value">{{ employeesStore.global_stats.activeAgents }}</span>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon bg-purple">⏱️</div>
          <div class="kpi-val">
            <span class="label">Resolución Media</span>
            <span class="value">{{ employeesStore.global_stats.avgResolutionTime }}</span>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon bg-yellow">⭐</div>
          <div class="kpi-val">
            <span class="label">CSAT Promedio</span>
            <span class="value">{{ employeesStore.global_stats.avgRating }} / 5.0</span>
          </div>
        </div>
      </section>

      <!-- Tabla de Gestión -->
      <section class="employees-workspace">
        <div class="table-toolbar">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input type="text" v-model="searchQuery" placeholder="Buscar por nombre, UID o rol..." />
          </div>
        </div>

        <div class="table-responsive">
          <table class="modern-table">
            <thead>
              <tr>
                <th>Operador</th>
                <th>Datos de Contacto</th>
                <th>Rol Técnico</th>
                <th>Estado</th>
                <th>Rendimiento (CSAT)</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="emp in filteredEmployees" :key="emp.id">
                <td>
                  <div class="employee-identity">
                    <div class="emp-avatar">{{ emp.name.charAt(0) }}{{ emp.name.split(' ')[1] ? emp.name.split(' ')[1].charAt(0) : '' }}</div>
                    <div>
                      <span class="emp-name">{{ emp.name }}</span>
                      <span class="emp-uid">{{ emp.id }}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="emp-contact">
                    <span>{{ emp.email }}</span>
                    <span class="text-sm">Área: {{ emp.department }}</span>
                  </div>
                </td>
                <td>
                  <span class="role-badge">{{ emp.role }}</span>
                </td>
                <td>
                  <span class="status-indicator" :class="getStatusBadge(emp.status)">{{ emp.status }}</span>
                </td>
                <td>
                  <div class="performance-metric">
                    <span>⭐ {{ emp.performance.csatRating }}</span>
                    <div class="bar-bg"><div class="bar-fill" :style="{ width: (emp.performance.csatRating / 5) * 100 + '%' }"></div></div>
                  </div>
                </td>
                <td>
                  <button class="btn-manage" @click="goToDetail(emp.id)">Ver Perfil</button>
                </td>
              </tr>
              <tr v-if="filteredEmployees.length === 0">
                <td colspan="6" class="empty-state">No se han encontrado registros aplicables.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.employees-container {
  padding: 2.5rem; background-color: #f1f5f9; min-height: calc(100vh - 60px); font-family: 'Inter', sans-serif;
}

.page-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; }
.title-section h1 { margin: 0 0 0.5rem 0; font-size: 1.8rem; font-weight: 800; color: #0f172a; }
.title-section p { margin: 0; color: #64748b; font-size: 1.05rem; }

.btn-primary {
  background-color: #2563eb; color: white; border: none; padding: 0.8rem 1.4rem; border-radius: 0.5rem;
  font-weight: 600; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.3);
}
.btn-primary:hover { background-color: #1d4ed8; transform: translateY(-2px); }

/* Loader */
.loader-box { padding: 4rem; text-align: center; color: #64748b; font-size: 1.1rem; }
.spinner { border: 4px solid #e2e8f0; border-top: 4px solid #3b82f6; border-radius: 50%; width: 45px; height: 45px; animation: spin 1s linear infinite; margin: 0 auto 1.5rem; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

/* KPIs Hub */
.global-kpis {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;
}
.kpi-card {
  background: white; border-radius: 0.75rem; padding: 1.5rem; display: flex; align-items: center; gap: 1rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;
}
.kpi-icon {
  width: 3.5rem; height: 3.5rem; border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;
}
.bg-blue { background: #eff6ff; color: #3b82f6; }
.bg-green { background: #ecfdf5; color: #10b981; }
.bg-purple { background: #faf5ff; color: #a855f7; }
.bg-yellow { background: #fefce8; color: #eab308; }

.kpi-val { display: flex; flex-direction: column; }
.kpi-val .label { font-size: 0.85rem; font-weight: 600; color: #64748b; text-transform: uppercase; }
.kpi-val .value { font-size: 1.7rem; font-weight: 800; color: #0f172a; line-height: 1.2; }

/* Tabla WorkSpace */
.employees-workspace {
  background: white; border-radius: 1rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;
  overflow: hidden;
}

.table-toolbar { padding: 1.5rem; border-bottom: 1px solid #e2e8f0; background: #fafbfc; }
.search-box {
  display: flex; align-items: center; background: white; border: 1px solid #cbd5e1; border-radius: 0.5rem;
  padding: 0.5rem 1rem; width: 100%; max-width: 400px;
}
.search-icon { margin-right: 0.5rem; opacity: 0.6; }
.search-box input { border: none; outline: none; width: 100%; font-size: 0.95rem; }

.table-responsive { overflow-x: auto; }
.modern-table { width: 100%; border-collapse: collapse; text-align: left; }
.modern-table th { padding: 1rem 1.5rem; background: #f8fafc; font-size: 0.8rem; font-weight: 700; color: #64748b; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; }
.modern-table td { padding: 1.25rem 1.5rem; border-bottom: 1px solid #f1f5f9; vertical-align: middle; }
.modern-table tbody tr:hover { background-color: #f8fafc; }

/* Elementos Internos de la Tabla */
.employee-identity { display: flex; align-items: center; gap: 1rem; }
.emp-avatar { width: 40px; height: 40px; border-radius: 50%; background: #3b82f6; color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; }
.emp-name { display: block; font-weight: 700; color: #0f172a; font-size: 0.95rem;}
.emp-uid { display: block; font-size: 0.75rem; color: #94a3b8; font-family: monospace; }

.emp-contact { display: flex; flex-direction: column; color: #475569; font-size: 0.9rem; }
.text-sm { font-size: 0.8rem; color: #94a3b8; margin-top: 0.2rem;}

.role-badge { background: #f1f5f9; border: 1px solid #cbd5e1; padding: 0.3rem 0.6rem; border-radius: 0.5rem; font-size: 0.8rem; font-weight: 600; color: #475569; }

.status-indicator { display: inline-flex; align-items: center; padding: 0.3rem 0.75rem; font-size: 0.8rem; font-weight: 700; border-radius: 1rem; }
.status-success { background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0; }
.status-danger { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
.status-warning { background: #fffbeb; color: #d97706; border: 1px solid #fde68a; }
.status-neutral { background: #f1f5f9; color: #64748b; }

.performance-metric { width: 120px; }
.performance-metric span { font-size: 0.85rem; font-weight: 700; margin-bottom: 0.3rem; display: block; color: #334155;}
.bar-bg { width: 100%; height: 6px; background: #e2e8f0; border-radius: 3px; overflow: hidden;}
.bar-fill { height: 100%; background: #eab308; border-radius: 3px; transition: width 0.5s;}

.btn-manage { background: white; border: 1.5px solid #cbd5e1; color: #2563eb; font-weight: 600; padding: 0.4rem 1rem; border-radius: 0.5rem; cursor: pointer; font-size: 0.85rem; transition: 0.2s;}
.btn-manage:hover { background: #eff6ff; border-color: #93c5fd; }
.empty-state { text-align: center; padding: 3rem; color: #64748b; font-style: italic;}

/* REGLAS MOBILE (Constraint final) */
@media (max-width: 768px) {
  .employees-container { padding: 1.25rem; }
  .page-header { flex-direction: column; align-items: stretch; gap: 1rem; }
  .action-section { width: 100%; }
  .action-section .btn-primary { width: 100%; display: block; text-align: center; }
  .search-box { max-width: 100%; }
}
</style>
