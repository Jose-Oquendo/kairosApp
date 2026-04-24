<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const pqrsList = ref([]);
const isLoading = ref(true);
const searchTerm = ref('');

// Cargar PQR simuladas (A reemplazar luego con llamada al controller PHP)
onMounted(() => {
  setTimeout(() => {
    pqrsList.value = [
      { id: 'PQ-1001', topic: 'Falla en plataforma web', type: 'Queja', status: 'En Proceso', date: '2026-03-21', citizen: 'Juan Pérez' },
      { id: 'PQ-1002', topic: 'Cobro injustificado', type: 'Reclamo', status: 'Pendiente', date: '2026-03-20', citizen: 'María Gómez' },
      { id: 'PQ-1003', topic: 'Certificado de paz y salvo', type: 'Petición', status: 'Resuelto', date: '2026-03-19', citizen: 'Carlos Ruiz' },
      { id: 'PQ-1004', topic: 'Mejorar horario de atención', type: 'Sugerencia', status: 'Pendiente', date: '2026-03-18', citizen: 'Ana Torres' },
    ];
    isLoading.value = false;
  }, 600);
});

const goToDetail = (id) => {
  router.push(`/pqrs/${id}`);
};

const getStatusBadge = (status) => {
  const map = {
    'Pendiente': 'bg-warning text-dark',
    'En Proceso': 'bg-primary text-white',
    'Resuelto': 'bg-success text-white'
  };
  return map[status] || 'bg-secondary';
};
</script>

<template>
  <div class="pqrs-container">
    <header class="page-header">
      <div>
        <h1 class="page-title">Directorio de PQRS</h1>
        <p class="page-subtitle">Visualice y gestione todas las Peticiones, Quejas, Reclamos y Sugerencias activas e históricas.</p>
      </div>
      <div>
        <button class="btn-primary" @click="router.push('/pqrs/create')">+ Nueva Radicación</button>
      </div>
    </header>

    <div class="search-bar">
      <input type="text" v-model="searchTerm" placeholder="Buscar por ID de Radicado o Ciudadano..." class="search-input" />
    </div>

    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Cargando registros...</p>
    </div>

    <div v-else class="table-card">
      <table class="data-table">
        <thead>
          <tr>
            <th>Radicado</th>
            <th>Tipo</th>
            <th>Ciudadano</th>
            <th>Asunto</th>
            <th>Ingreso</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pqrs in pqrsList" :key="pqrs.id">
            <td class="font-bold">{{ pqrs.id }}</td>
            <td><span class="type-label">{{ pqrs.type }}</span></td>
            <td>{{ pqrs.citizen }}</td>
            <td class="truncate" :title="pqrs.topic">{{ pqrs.topic }}</td>
            <td class="text-muted">{{ pqrs.date }}</td>
            <td>
              <span class="status-badge" :class="getStatusBadge(pqrs.status)">{{ pqrs.status }}</span>
            </td>
            <td>
              <button class="btn-action" @click="goToDetail(pqrs.id)">Ver Operación</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.pqrs-container {
  padding: 2.5rem;
  background-color: #f8fafc;
  min-height: calc(100vh - 60px);
  color: #334155;
  font-family: 'Inter', system-ui, sans-serif;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.5rem 0;
}

.page-subtitle {
  color: #64748b;
  margin: 0;
  font-size: 1rem;
}

.btn-primary {
  background-color: #3b82f6;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
  transition: transform 0.2s, background-color 0.2s;
}

.btn-primary:hover {
  background-color: #2563eb;
  transform: translateY(-2px);
}

.search-bar {
  margin-bottom: 2rem;
}

.search-input {
  width: 100%;
  max-width: 400px;
  padding: 0.75rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.table-card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  overflow-x: auto;
  border: 1px solid #f1f5f9;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.data-table th {
  background-color: #f8fafc;
  padding: 1.25rem 1.5rem;
  color: #475569;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 2px solid #e2e8f0;
}

.data-table td {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
  font-size: 0.95rem;
  vertical-align: middle;
}

.data-table tbody tr:hover {
  background-color: #f8fafc;
}

.font-bold {
  font-weight: 600;
  color: #0f172a;
}

.type-label {
  font-weight: 600;
  color: #64748b;
}

.truncate {
  max-width: 200px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.text-muted {
  color: #94a3b8;
}

.status-badge {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
}

.bg-warning { background-color: #fefce8; color: #eab308; }
.bg-primary { background-color: #eff6ff; color: #3b82f6; }
.bg-success { background-color: #f0fdf4; color: #22c55e; }
.bg-secondary { background-color: #f1f5f9; color: #64748b; }

.btn-action {
  background-color: white;
  border: 1px solid #cbd5e1;
  padding: 0.4rem 0.8rem;
  border-radius: 0.375rem;
  color: #3b82f6;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-action:hover {
  background-color: #eff6ff;
  border-color: #bfdbfe;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem;
}

.spinner {
  border: 4px solid #f1f5f9;
  border-top: 4px solid #3b82f6;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

/* REGLAS MOBILE (Constraint final) */
@media (max-width: 768px) {
  .pqrs-container { padding: 1.25rem; }
  .page-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
  .btn-primary { width: 100%; text-align: center; }
  .search-input { max-width: 100%; }
}
</style>
