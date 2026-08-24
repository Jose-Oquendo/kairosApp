<script setup>
import { onMounted, ref } from 'vue';
// import { useRouter } from 'vue-router';
import { useEmployeesStore } from '@/stores/Controllers/employees';

const props = defineProps({
  id: {
    type: String,
    required: true
  }
});

// const router = useRouter();
const employeesStore = useEmployeesStore();
const employee = ref(null);
const isLoading = ref(true);

onMounted(async () => {
  // Asegurar que exista la data, si se entró directo por URL
  if (employeesStore.data_employees.length === 0) {
    await employeesStore.fetchEmployees();
  }

  employee.value = await employeesStore.getEmployeeById(props.id);
  console.log(employee.value);
  isLoading.value = false;
  employeesStore.pagetitle = "";
  employeesStore.subtitle = "";
});

const getStatusBadge = (status) => {
  const mapping = {
    'Activo': 'status-success',
    'Inactivo': 'status-danger',
    'Vacaciones': 'status-warning'
  };
  return mapping[status] || 'status-neutral';
};

const returnToList = () => {
  employeesStore.view_details = false;
  employeesStore.view_create = false;
  employeesStore.pagetitle = "";
  employeesStore.subtitle = "";
};

const setEditForm = async () => {
  employeesStore.view_create = true;
  employeesStore.view_details = false;
  await employeesStore.populateEditForm(employee.value);
};

</script>

<template>
  <div>
    <div class="action-section">
      <button class="btn btn-back" @click="returnToList">← Volver al Directorio</button>
    </div>
    <div v-if="isLoading || !employee" class="loader-box">
      <div class="spinner"></div>
      <p>Localizando expediente del operador en la base de datos...</p>
    </div>
    <template v-else>
      <div class="profile-header">
        <div class="header-content">
          <div class="header-identity">
            <div class="avatar-large">{{ employee.name.charAt(0) }}{{ employee.name.split(' ')[1] ? employee.name.split(' ')[1].charAt(0) : '' }}</div>
            <div class="identity-info">
              <h1>{{ employee.name }}</h1>
              <p>{{ employee.role }} | {{ employee.department }}</p>
            </div>
          </div>
          <div class="header-actions">
            <span class="status-indicator" :class="getStatusBadge(employee.status)">{{ employee.status }}</span>
            <button class="btn-edit" @click="setEditForm">Editar Datos / Permisos</button>
          </div>
        </div>
      </div>

      <div class="panels-grid">
        <!-- Panel 1: Info Base -->
        <section class="panel-card info-panel">
          <h3>Información Operativa</h3>
          <ul class="info-list">
            <li>
              <span class="lbl">ID Único Módulo Auth</span>
              <span class="val font-mono">{{ employee.id }}</span>
            </li>
            <li>
              <span class="lbl">Correo Electrónico Laboral</span>
              <span class="val">{{ employee.email }}</span>
            </li>
            <li>
              <span class="lbl">Fecha de Ingreso</span>
              <span class="val">{{ employee.joinDate }}</span>
            </li>
          </ul>
        </section>

        <!-- Panel 2: Rendimiento -->
        <section class="panel-card perf-panel">
          <h3>Métricas de Rendimiento General (Histórico)</h3>

          <div class="metrics-grid">
            <div class="metric-box">
              <span class="m-icon">✅</span>
              <span class="m-val">{{ employee.performance.ticketsResolved }}</span>
              <span class="m-lbl">PQRS Resueltos</span>
            </div>
            <div class="metric-box">
              <span class="m-icon">⏳</span>
              <span class="m-val">{{ employee.performance.pendingTickets }}</span>
              <span class="m-lbl">Tickets Pendientes Hoy</span>
            </div>
            <div class="metric-box">
              <span class="m-icon">⏱️</span>
              <span class="m-val">{{ employee.performance.avgTime }}</span>
              <span class="m-lbl">ANS Promedio de Escaneo</span>
            </div>
          </div>

          <div class="bars-container">
            <div class="bar-item">
              <div class="bar-head">
                <span>Rango de Satisfacción Cliente (CSAT)</span>
                <strong>{{ employee.performance.csatRating }} / 5.0</strong>
              </div>
              <div class="bar-bg"><div class="bar-fill csat-color" :style="{ width: (employee.performance.csatRating / 5) * 100 + '%' }"></div></div>
            </div>

            <div class="bar-item">
              <div class="bar-head">
                <span>Tasa Efectiva de Resolución (FCR)</span>
                <strong>{{ employee.performance.resolutionRate }}%</strong>
              </div>
              <div class="bar-bg"><div class="bar-fill rate-color" :style="{ width: employee.performance.resolutionRate + '%' }"></div></div>
            </div>
          </div>

        </section>
      </div>
    </template>
  </div>
</template>

<style scoped>
.loader-box { padding: 5rem; text-align: center; color: #64748b; font-size: 1.1rem; }
.spinner { border: 4px solid #e2e8f0; border-top: 4px solid #3b82f6; border-radius: 50%; width: 45px; height: 45px; animation: spin 1s linear infinite; margin: 0 auto 1.5rem; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

.profile-header { margin-bottom: 2rem; }

.btn-back { background: transparent; border: none; color: #64748b; font-weight: 600; padding: 0; margin-bottom: 1.5rem; cursor: pointer; transition: color 0.2s;}
.btn-back:hover { color: #0f172a; }

.header-content { display: flex; justify-content: space-between; align-items: center; background: white; padding: 2rem; border-radius: 1rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;}
.header-identity { display: flex; align-items: center; gap: 1.5rem; }
.avatar-large { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 800;}
.identity-info h1 { margin: 0 0 0.25rem 0; font-size: 2rem; font-weight: 800; color: #0f172a; letter-spacing: -0.025em;}
.identity-info p { margin: 0; font-size: 1.1rem; color: #64748b; font-weight: 500;}

.header-actions { display: flex; align-items: center; gap: 1.5rem; }
.btn-edit { background: white; border: 1.5px solid #cbd5e1; color: #0f172a; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: 0.2s;}
.btn-edit:hover { background: #f8fafc; border-color: #94a3b8; }

.status-indicator { padding: 0.4rem 1rem; font-size: 0.9rem; font-weight: 700; border-radius: 1rem; text-transform: uppercase; }
.status-success { background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0; }
.status-danger { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
.status-warning { background: #fffbeb; color: #d97706; border: 1px solid #fde68a; }

.panels-grid { display: grid; grid-template-columns: 1fr 2.5fr; gap: 1.5rem; }
.panel-card { background: white; border-radius: 1rem; padding: 2rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;}
.panel-card h3 { margin: 0 0 1.5rem 0; font-size: 1.25rem; font-weight: 700; color: #0f172a; border-bottom: 2px solid #f1f5f9; padding-bottom: 0.75rem;}

.info-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1.25rem; }
.info-list li { display: flex; flex-direction: column; gap: 0.3rem;}
.lbl { font-size: 0.85rem; color: #64748b; font-weight: 600; text-transform: uppercase;}
.val { font-size: 1.05rem; color: #0f172a; font-weight: 500;}
.font-mono { font-family: monospace; letter-spacing: 0.05em; color: #3b82f6;}

.metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-bottom: 2rem;}
.metric-box { background: #f8fafc; border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 0.75rem; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;}
.m-icon { font-size: 1.8rem; margin-bottom: 0.5rem; display: block;}
.m-val { font-size: 2rem; font-weight: 800; color: #0f172a; margin-bottom: 0.2rem;}
.m-lbl { font-size: 0.85rem; color: #64748b; font-weight: 600;}

.bars-container { display: flex; flex-direction: column; gap: 1.5rem; }
.bar-head { display: flex; justify-content: space-between; font-size: 0.95rem; color: #475569; margin-bottom: 0.5rem;}
.bar-head strong { color: #0f172a; font-size: 1.1rem;}
.bar-bg { width: 100%; height: 10px; background: #e2e8f0; border-radius: 5px; overflow: hidden;}
.bar-fill { height: 100%; border-radius: 5px; transition: width 1s ease-in-out;}
.csat-color { background-color: #f59e0b; }
.rate-color { background-color: #10b981; }

/* REGLAS MOBILE (Constraint final) */
@media (max-width: 900px) {
  .header-content { flex-direction: column; align-items: flex-start; gap: 1.5rem; padding: 1.5rem; }
  .header-identity { width: 100%; flex-direction: column; text-align: center; }
  .header-actions { width: 100%; flex-direction: column; gap: 1rem; }
  .btn-edit { width: 100%; text-align: center; }
  .panels-grid { grid-template-columns: 1fr; }
  .metrics-grid { grid-template-columns: 1fr; }
}
</style>
