<script setup>
defineProps({
  stats: {
    type: Object,
    default: () => ({
      total: 4,
      pending: 2,
      resolved: 1,
      inProcess: 1
    })
  }
});
</script>

<template>
  <div class="control-panel">
    <div class="stat-card">
      <div class="stat-icon">📥</div>
      <div class="stat-info">
        <span class="stat-label">Total Radicadas</span>
        <span class="stat-value">{{ stats.total }}</span>
      </div>
    </div>
    <div class="stat-card warning">
      <div class="stat-icon">⏳</div>
      <div class="stat-info">
        <span class="stat-label">Pendientes</span>
        <span class="stat-value">{{ stats.pending }}</span>
      </div>
    </div>
    <div class="stat-card info">
      <div class="stat-icon">⚙️</div>
      <div class="stat-info">
        <span class="stat-label">En Proceso</span>
        <span class="stat-value">{{ stats.inProcess }}</span>
      </div>
    </div>
    <div class="stat-card success">
      <div class="stat-icon">✅</div>
      <div class="stat-info">
        <span class="stat-label">Resueltas</span>
        <span class="stat-value">{{ stats.resolved }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.control-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
  border-left: 4px solid #3b82f6; /* Default accent */
}

.stat-card.warning { border-left-color: #eab308; }
.stat-card.info { border-left-color: #3b82f6; }
.stat-card.success { border-left-color: #22c55e; }

.stat-icon {
  font-size: 2rem;
  background: #f8fafc;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 0.85rem;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
}
</style>
