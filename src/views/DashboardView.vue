<script setup>
import { onMounted, ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useDashboardStore } from '@/stores/Controllers/dashboard';
import { useEmployeesStore } from '@/stores/Controllers/employees';

const authStore = useAuthStore();
const employeesStore = useEmployeesStore();
const dashboardStore = useDashboardStore();
const employee = ref(null);

// Cargar métricas al inicializar la vista (Llamada al backend PHP)
onMounted(async () => {
  employee.value = await employeesStore.getEmployeeById(authStore.user.id);
  dashboardStore.fetchDashboardData();
});

/**
 * Retorna las clases CSS específicas según el estado de la PQRS.
 * @param {string} status - El estado actual ('Pendiente', 'En Proceso', 'Resuelto')
 * @returns {string} Clase CSS correspondiente
 */
const getStatusClass = (status) => {
    const statusMap = {
        'Pendiente': 'status-pending',
        'En Proceso': 'status-process',
        'Resuelto': 'status-resolved'
    };
    return statusMap[status] || 'status-default';
};

/**
 * Retorna clases CSS para resaltar visualmente el tipo de petición.
 * @param {string} type - El tipo de radicado ('Petición', 'Queja', etc)
 * @returns {string} Clase CSS correspondiente
 */
const getTypeClass = (type) => {
    const typeMap = {
        'Petición': 'type-petition',
        'Queja': 'type-complaint',
        'Reclamo': 'type-claim',
        'Sugerencia': 'type-suggestion'
    };
    return typeMap[type] || 'type-default';
};
</script>

<template>
    <main class="panel-container">
        <div class="page-header dashboard-header">
            <div class="title-section">
                <h1 class="page-title">Dashboard Analítico</h1>
                <p class="page-subtitle">Bienvenido, <strong>{{ authStore.user?.name || 'Operador' }}</strong>. Resumen
                    operativo de Call Center y PQRS.</p>
            </div>
            <div class="employee-summary" v-if="employee">
              <div>
                <p><strong>Nombre:</strong> {{ employee.name }}</p>
                <p><strong>Correo:</strong> {{ employee.email }}</p>
                <p><strong>Rol:</strong> {{ employee.role }}</p>
              </div>
              <div class="emp-avatar">{{ employee.name.charAt(0) }}{{ employee.name.split(' ')[1] ? employee.name.split(' ')[1].charAt(0) : '' }}</div>
            </div>
        </div>
        <!-- Encabezado del Dashboard -->
        <section class="dashboard-content">
            <!-- Estados de Carga y Error -->
            <div v-if="dashboardStore.isLoading" class="status-box loading">
                <div class="spinner"></div>
                <p>Cargando métricas en tiempo real desde el servidor...</p>
            </div>

            <div v-else-if="dashboardStore.error" class="status-box error">
                <p>⚠️ {{ dashboardStore.error }}</p>
            </div>

            <div v-else class="widgets-wrapper">
                <!-- Bloque 1: Métricas de Call Center -->
                <section class="widget-group">
                    <h2 class="group-title">Rendimiento Call Center</h2>
                    <button class="btn btn-primary" @click="dashboardStore.fetchDashboardData()"
                        :disabled="dashboardStore.isLoading">
                        <span v-if="dashboardStore.isLoading">↻ Actualizando...</span>
                        <span v-else>↻ Actualizar Datos</span>
                    </button>
                    <div class="cards-grid">
                        <div class="kpi-card">
                            <div class="kpi-icon primary-bg">📞</div>
                            <div class="kpi-details">
                                <span class="kpi-label">Llamadas Totales</span>
                                <span class="kpi-value">{{ dashboardStore.metrics.totalCalls }}</span>
                            </div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-icon success-bg">✅</div>
                            <div class="kpi-details">
                                <span class="kpi-label">Contestadas</span>
                                <span class="kpi-value">{{ dashboardStore.metrics.answeredCalls }}</span>
                            </div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-icon danger-bg">❌</div>
                            <div class="kpi-details">
                                <span class="kpi-label">Perdidas</span>
                                <span class="kpi-value">{{ dashboardStore.metrics.missedCalls }}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Bloque 2: Métricas de PQRS -->
                <section class="widget-group">
                    <h2 class="group-title">Estado de PQRS</h2>
                    <div class="cards-grid">
                        <div class="kpi-card">
                            <div class="kpi-icon warning-bg">📂</div>
                            <div class="kpi-details">
                                <span class="kpi-label">Casos Activos</span>
                                <span class="kpi-value">{{ dashboardStore.metrics.activePqrs }}</span>
                            </div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-icon alert-bg">⏳</div>
                            <div class="kpi-details">
                                <span class="kpi-label">Pendientes de Acción</span>
                                <span class="kpi-value">{{ dashboardStore.metrics.pendingPqrs }}</span>
                            </div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-icon info-bg">📁</div>
                            <div class="kpi-details">
                                <span class="kpi-label">Resueltos (Histórico)</span>
                                <span class="kpi-value">{{ dashboardStore.metrics.resolvedPqrs }}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Bloque 3: Tabla de Flujo Reciente -->
                <section class="widget-group full-width">
                    <h2 class="group-title">Flujo de PQRS Recientes</h2>
                    <div class="table-container">
                        <table class="mytable">
                            <thead>
                                <tr>
                                    <th>Radicado</th>
                                    <th>Tipo</th>
                                    <th>Ciudadano / Entidad</th>
                                    <th>Fecha Ingreso</th>
                                    <th>Estado Actual</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="pqrs in dashboardStore.recentPqrs" :key="pqrs.id">
                                    <td class="fw-bold text-dark">{{ pqrs.id }}</td>
                                    <td>
                                        <span class="badge" :class="getTypeClass(pqrs.type)">{{ pqrs.type }}</span>
                                    </td>
                                    <td>{{ pqrs.user }}</td>
                                    <td class="text-muted">{{ pqrs.date }}</td>
                                    <td>
                                        <div class="status-indicator" :class="getStatusClass(pqrs.status)">
                                            <div class="dot"></div> {{ pqrs.status }}
                                        </div>
                                    </td>
                                    <td>
                                        <button class="btn btnlight-outline">Revisar Caso</button>
                                    </td>
                                </tr>
                                <tr v-if="dashboardStore.recentPqrs.length === 0">
                                    <td colspan="6" class="text-center empty-state">No hay registros recientes
                                        disponibles.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </section>
    </main>
</template>

<style scoped>

.employee-summary {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.emp-avatar { width: 80px; height: 80px; border-radius: 50%; background: #3b82f6; color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 2rem; }

/*************************************************** */
.status-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem;
    background: white;
    border-radius: 1rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    margin-bottom: 2rem;
}

.spinner {
    border: 4px solid #f1f5f9;
    border-top: 4px solid #3b82f6;
    border-radius: 50%;
    width: 45px;
    height: 45px;
    animation: spin 1s linear infinite;
    margin-bottom: 1.2rem;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

.error {
    color: #ef4444;
    font-weight: 600;
    font-size: 1.1rem;
}

.widgets-wrapper {
    display: flex;
    flex-direction: column;
    gap: 3rem;
}

.group-title {
    font-size: 1.35rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 1.25rem;
    letter-spacing: -0.015em;
}

.cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.75rem;
    margin-top: 1rem;
}

.kpi-card {
    background: white;
    border-radius: 1rem;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1.2rem;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.03);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    border: 1px solid #f1f5f9;
}

.kpi-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 20px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05);
}

.kpi-icon {
    width: 4rem;
    height: 4rem;
    border-radius: 0.85rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.75rem;
}

.kpi-details {
    display: flex;
    flex-direction: column;
}

.kpi-label {
    font-size: 0.9rem;
    color: #64748b;
    font-weight: 600;
    margin-bottom: 0.25rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.kpi-value {
    font-size: 2rem;
    font-weight: 800;
    color: #0f172a;
    line-height: 1.1;
}

.primary-bg {
    background-color: #eff6ff;
    color: #3b82f6;
}

.success-bg {
    background-color: #f0fdf4;
    color: #22c55e;
}

.danger-bg {
    background-color: #fef2f2;
    color: #ef4444;
}

.warning-bg {
    background-color: #fefce8;
    color: #eab308;
}

.alert-bg {
    background-color: #fff7ed;
    color: #f97316;
}

.info-bg {
    background-color: #f8fafc;
    color: #64748b;
}

.badge {
    padding: 0.4rem 0.85rem;
    border-radius: 2rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.025em;
    text-transform: uppercase;
    display: inline-block;
}

.type-petition {
    background-color: #eff6ff;
    color: #1d4ed8;
    border: 1px solid #bfdbfe;
}

.type-complaint {
    background-color: #fef2f2;
    color: #b91c1c;
    border: 1px solid #fecaca;
}

.type-claim {
    background-color: #fff7ed;
    color: #c2410c;
    border: 1px solid #fed7aa;
}

.type-suggestion {
    background-color: #f0fdf4;
    color: #15803d;
    border: 1px solid #bbf7d0;
}

.type-default {
    background-color: #f1f5f9;
    color: #475569;
    border: 1px solid #cbd5e1;
}

.status-indicator {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-weight: 600;
    font-size: 0.85rem;
}

.dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
}

.status-pending {
    color: #ea580c;
}

.status-pending .dot {
    background-color: #f97316;
    box-shadow: 0 0 0 3px #ffedd5;
}

.status-process {
    color: #2563eb;
}

.status-process .dot {
    background-color: #3b82f6;
    box-shadow: 0 0 0 3px #dbeafe;
}

.status-resolved {
    color: #16a34a;
}

.status-resolved .dot {
    background-color: #22c55e;
    box-shadow: 0 0 0 3px #dcfce3;
}

.status-default {
    color: #475569;
}

.status-default .dot {
    background-color: #64748b;
}

.fw-bold {
    font-weight: 700;
}

.text-dark {
    color: #0f172a;
}

.text-muted {
    color: #64748b;
}

.text-center {
    text-align: center;
}

.empty-state {
    padding: 3rem !important;
    color: #64748b;
    font-style: italic;
}

@media (max-width: 768px) {

    .btn-primary {
        width: 100%;
        text-align: center;
    }

    .cards-grid {
        grid-template-columns: 1fr;
    }

    .table-container {
        overflow-x: auto;
        border-radius: 0.5rem;
    }

    .modern-table th,
    .modern-table td {
        padding: 1rem;
        white-space: nowrap;
    }
}

</style>
