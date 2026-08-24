<script setup>
import { onMounted, computed } from 'vue';
// import { useRouter } from 'vue-router
import { useEmployeesStore } from '@/stores/Controllers/employees';
import JTable from '@/components/web/j-table.vue';

// const router = useRouter();
const employeesStore = useEmployeesStore();

onMounted(() => {
  employeesStore.fetchEmployees();

});

setInterval(() => {
  employeesStore.fetchEmployees();
}, 30000); // Actualiza cada 10 segundos (10000 milisegundos)

const filteredEmployees = computed(() => {
  return employeesStore.data_employees.filter(emp => {
    return emp.name.toLowerCase().includes(employeesStore.searchQuery.toLowerCase()) ||
           emp.id.toLowerCase().includes(employeesStore.searchQuery.toLowerCase()) ||
           emp.role.toLowerCase().includes(employeesStore.searchQuery.toLowerCase());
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
  // router.push(`/employees/${id}`);
  employeesStore.view_details = true;
  employeesStore.selectedEmployeeId = String(id); // Seleccionar el empleado en el store
};
</script>

<template>
  <!-- Estado de Carga / Hub de Métricas Globales -->
  <div v-if="employeesStore.isLoading" class="loader-box">
    <div class="spinner"></div>
    <p>Cargando información del Staff...</p>
  </div>
  <template v-else>
    <j-table :data="['Operador', 'Datos de Contacto', 'Rol Técnico', 'Estado', 'Rendimiento (CSAT)', 'Acciones']">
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
    </j-table>
  </template>
</template>

<style scoped>
.btn-primary {
  background-color: #2563eb; color: white; border: none; padding: 0.8rem 1.4rem; border-radius: 0.5rem;
  font-weight: 600; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.3);
}
.btn-primary:hover { background-color: #1d4ed8; transform: translateY(-2px); }

/* Loader */
.loader-box { padding: 4rem; text-align: center; color: #64748b; font-size: 1.1rem; }
.spinner { border: 4px solid #e2e8f0; border-top: 4px solid #3b82f6; border-radius: 50%; width: 45px; height: 45px; animation: spin 1s linear infinite; margin: 0 auto 1.5rem; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }


/* Elementos Internos de la Tabla */
.employee-identity { display: flex; align-items: center; gap: 1rem; padding: 1rem; }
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
  .search-box { max-width: 100%; }
}
</style>
