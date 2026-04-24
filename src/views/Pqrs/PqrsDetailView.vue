<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const props = defineProps({
  id: {
    type: String,
    required: true
  }
});

const router = useRouter();
const currentTab = ref('general'); // 'general', 'seguimiento', 'adjuntos'
const isLoading = ref(true);

const pqrsData = ref({});
const timeline = ref([]);

// Simulando carga de datos desde el Controller PHP
onMounted(() => {
  setTimeout(() => {
    pqrsData.value = {
      id: props.id,
      type: 'Queja',
      status: 'En Proceso',
      date: '2026-03-21 10:30 AM',
      citizenName: 'Juan Pérez',
      citizenId: '1020304050',
      email: 'juan.perez@example.com',
      topic: 'Falla persistente en plataforma',
      description: 'Llevo tres días intentando ingresar al sistema y siempre me arroja un error 500 temporal. Necesito respuesta urgente.'
    };
    
    timeline.value = [
      { date: '2026-03-21 10:30 AM', user: 'Sistema', action: 'Radicación generada exitosamente.', icon: '📩' },
      { date: '2026-03-21 11:00 AM', user: 'Operador Admin', action: 'Caso asignado a Soporte Técnico Nivel 2.', icon: '🧑‍💻' },
      { date: '2026-03-22 09:15 AM', user: 'Soporte T1', action: 'Se escaló por no respuesta y se pidió revisión BD.', icon: '⚙️' }
    ];
    
    isLoading.value = false;
  }, 800);
});

const setTab = (tab) => {
  currentTab.value = tab;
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
  <div class="detail-container">
    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Cargando detalles de la Radicación {{ id }}...</p>
    </div>

    <div v-else class="content-wrapper">
      <header class="detail-header">
        <div class="header-main">
          <button class="btn-back" @click="router.back()">← Volver</button>
          <div class="title-row">
            <h1 class="title">Operación de Radicado: {{ pqrsData.id }}</h1>
            <span class="status-badge" :class="getStatusBadge(pqrsData.status)">{{ pqrsData.status }}</span>
          </div>
          <p class="subtitle">Asunto: <strong>{{ pqrsData.topic }}</strong></p>
        </div>
        <div class="header-actions">
          <button class="btn-primary">Resolver Caso</button>
        </div>
      </header>

      <!-- MÓDULO TAB DE NAVEGACIÓN -->
      <nav class="tabs-nav">
        <button class="tab-button" :class="{'active': currentTab === 'general'}" @click="setTab('general')">
          📁 Información General
        </button>
        <button class="tab-button" :class="{'active': currentTab === 'seguimiento'}" @click="setTab('seguimiento')">
          ⏱️ Línea de Seguimiento
        </button>
        <button class="tab-button" :class="{'active': currentTab === 'adjuntos'}" @click="setTab('adjuntos')">
          📎 Archivos Adjuntos
        </button>
      </nav>

      <!-- CONTENIDO DE LOS TABS -->
      <main class="tab-content">
        <!-- Tab: Información General -->
        <section v-if="currentTab === 'general'" class="tab-pane fade-in">
          <div class="info-grid">
            <div class="info-block">
              <span class="info-label">Tipo de Solicitud</span>
              <span class="info-value">{{ pqrsData.type }}</span>
            </div>
            <div class="info-block">
              <span class="info-label">Fecha de Ingreso</span>
              <span class="info-value">{{ pqrsData.date }}</span>
            </div>
            <div class="info-block">
              <span class="info-label">Nombre del Ciudadano</span>
              <span class="info-value">{{ pqrsData.citizenName }}</span>
            </div>
            <div class="info-block">
              <span class="info-label">Documento</span>
              <span class="info-value">{{ pqrsData.citizenId }}</span>
            </div>
            <div class="info-block">
              <span class="info-label">Correo Electrónico</span>
              <span class="info-value">{{ pqrsData.email }}</span>
            </div>
          </div>
          <div class="info-block span-full mt-4">
            <span class="info-label">Descripción Detallada</span>
            <p class="info-text-box">{{ pqrsData.description }}</p>
          </div>
        </section>

        <!-- Tab: Seguimiento -->
        <section v-if="currentTab === 'seguimiento'" class="tab-pane fade-in">
          <div class="timeline">
            <div v-for="(event, index) in timeline" :key="index" class="timeline-item">
              <div class="timeline-icon">{{ event.icon }}</div>
              <div class="timeline-content">
                <div class="timeline-header">
                  <span class="timeline-date">{{ event.date }}</span>
                  <span class="timeline-user">Por: {{ event.user }}</span>
                </div>
                <p class="timeline-action">{{ event.action }}</p>
              </div>
            </div>
          </div>
          <div class="action-box">
             <textarea rows="3" placeholder="Añadir nueva observación o derivar..."></textarea>
             <button class="btn-secondary mt-2">Guardar Nota</button>
          </div>
        </section>

        <!-- Tab: Archivos Adjuntos -->
        <section v-if="currentTab === 'adjuntos'" class="tab-pane fade-in">
          <div class="empty-state">
            <span class="empty-icon">📂</span>
            <p>No hay archivos adjuntos asociados a esta solicitud.</p>
            <button class="btn-outline-small mt-2">Subir Documento</button>
          </div>
        </section>

      </main>
    </div>
  </div>
</template>

<style scoped>
.detail-container {
  padding: 2.5rem;
  background-color: #f8fafc;
  min-height: calc(100vh - 60px);
  color: #334155;
  font-family: 'Inter', system-ui, sans-serif;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
}

.spinner {
  border: 4px solid #e2e8f0; border-top: 4px solid #3b82f6; border-radius: 50%;
  width: 50px; height: 50px; animation: spin 1s linear infinite; margin-bottom: 1rem;
}
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

/* Header */
.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.btn-back {
  background: none; border: none; color: #64748b; font-weight: 600; cursor: pointer;
  padding: 0; margin-bottom: 0.5rem; transition: color 0.2s;
}
.btn-back:hover { color: #0f172a; }

.title-row { display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem; }
.title { font-size: 1.8rem; font-weight: 800; color: #0f172a; margin: 0; }
.subtitle { color: #475569; font-size: 1.1rem; margin: 0; }

.status-badge {
  padding: 0.35rem 0.85rem; border-radius: 999px; font-size: 0.85rem; font-weight: 700;
}
.bg-warning { background-color: #fefce8; color: #eab308; border: 1px solid #fef08a;}
.bg-primary { background-color: #eff6ff; color: #3b82f6; border: 1px solid #bfdbfe;}
.bg-success { background-color: #f0fdf4; color: #22c55e; border: 1px solid #bbf7d0;}

/* Botones principales */
.btn-primary {
  background-color: #16a34a; color: white; border: none; padding: 0.75rem 1.5rem;
  border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: 0.2s;
}
.btn-primary:hover { background-color: #15803d; transform: translateY(-2px); }

/* Módulo de Tabs */
.tabs-nav {
  display: flex; gap: 0.5rem; margin-bottom: 1.5rem; border-bottom: 2px solid #e2e8f0;
}
.tab-button {
  background: none; border: none; padding: 1rem 1.5rem; font-size: 1rem; font-weight: 600;
  color: #64748b; cursor: pointer; position: relative; transition: color 0.2s;
}
.tab-button:hover { color: #0f172a; }
.tab-button.active { color: #3b82f6; }
.tab-button.active::after {
  content: ''; position: absolute; bottom: -2px; left: 0; width: 100%; height: 3px;
  background-color: #3b82f6; border-radius: 3px 3px 0 0;
}

/* Contenido de Tab */
.tab-content {
  background: white; border-radius: 1rem; padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); border: 1px solid #f1f5f9;
}
.fade-in { animation: fadeIn 0.3s ease-in-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

/* Grid Información General */
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
.info-block { display: flex; flex-direction: column; }
.span-full { grid-column: 1 / -1; }
.mt-4 { margin-top: 1.5rem; }
.info-label { font-size: 0.85rem; color: #64748b; font-weight: 600; text-transform: uppercase; margin-bottom: 0.3rem; }
.info-value { font-size: 1.1rem; color: #0f172a; font-weight: 500; }
.info-text-box { background: #f8fafc; padding: 1.25rem; border-radius: 0.75rem; border: 1px solid #e2e8f0; line-height: 1.6; color: #334155; }

/* Timeline (Seguimiento) */
.timeline { display: flex; flex-direction: column; gap: 1.5rem; margin-bottom: 2rem; position: relative; }
.timeline::before { content: ''; position: absolute; left: 1.25rem; top: 0; bottom: 0; width: 2px; background: #e2e8f0; }
.timeline-item { display: flex; gap: 1.5rem; position: relative; z-index: 2; }
.timeline-icon { width: 40px; height: 40px; background: white; border: 2px solid #e2e8f0; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
.timeline-content { background: #f8fafc; padding: 1.25rem; border-radius: 0.75rem; border: 1px solid #e2e8f0; flex: 1; }
.timeline-header { display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.85rem; }
.timeline-date { font-weight: 600; color: #475569; }
.timeline-user { color: #64748b; font-style: italic; }
.timeline-action { margin: 0; color: #0f172a; font-weight: 500; }

/* Action Box */
.action-box textarea { width: 100%; border: 1px solid #cbd5e1; border-radius: 0.5rem; padding: 1rem; resize: vertical; outline: none; }
.action-box textarea:focus { border-color: #3b82f6; }
.mt-2 { margin-top: 0.5rem; }
.btn-secondary { background: #3b82f6; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; }

/* Adjuntos Empty State */
.empty-state { text-align: center; padding: 3rem 1rem; color: #64748b; }
.empty-icon { font-size: 3rem; display: block; margin-bottom: 1rem; }
.btn-outline-small { background: transparent; border: 1.5px solid #cbd5e1; color: #475569; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; }
.btn-outline-small:hover { background: #f1f5f9; border-color: #94a3b8; }

/* REGLAS MOBILE (Constraint final) */
@media (max-width: 768px) {
  .detail-container { padding: 1rem; }
  .detail-header { flex-direction: column; gap: 1rem; }
  .title-row { flex-direction: column; align-items: flex-start; gap: 0.5rem; }
  .tabs-nav { overflow-x: auto; white-space: nowrap; padding-bottom: 0.5rem; }
  .tab-button { padding: 0.75rem 1rem; }
  .timeline::before { left: 1rem; }
  .timeline-icon { width: 32px; height: 32px; font-size: 1rem; }
}
</style>
