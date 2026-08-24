<script setup lang='ts'>
import { useEmployeesStore } from '@/stores/Controllers/employees';

const employeesStore = useEmployeesStore();

</script>
<template lang="">
  <section class="global-kpis">
    <div class="kpi-card bg-blue">
      <!-- <div class="kpi-icon bg-blue">👥</div> -->
      <div class="kpi-val">
        <span class="label">Total Operadores</span>
        <span class="value">{{ employeesStore.global_stats.totalEmployees }}</span>
      </div>
    </div>
    <div class="kpi-card bg-green">
      <!-- <div class="kpi-icon bg-green">🟢</div> -->
      <div class="kpi-val">
        <span class="label">En Línea Ahora</span>
        <span class="value">{{ employeesStore.global_stats.activeAgents }}</span>
      </div>
    </div>
    <div class="kpi-card bg-purple">
      <!-- <div class="kpi-icon bg-purple">⏱️</div> -->
      <div class="kpi-val">
        <span class="label">Resolución Media</span>
        <span class="value">{{ employeesStore.global_stats.avgResolutionTime }}</span>
      </div>
    </div>
    <div class="kpi-card bg-yellow">
      <!-- <div class="kpi-icon bg-yellow">⭐</div> -->
      <div class="kpi-val">
        <span class="label">CSAT Promedio</span>
        <span class="value">{{ employeesStore.global_stats.avgRating }} / 5.0</span>
      </div>
    </div>
  </section>
</template>
<style scoped>
  /* KPIs Hub */
  .global-kpis {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;
  }
  .kpi-card {
    background: white;
    border-radius: 0.75rem; padding: 1.5rem; display: flex; align-items: center; gap: 1rem;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05); border: 0.7px solid #64748b7f;
  }
  /* .kpi-icon {
    width: 3.5rem; height: 3.5rem; border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;
  } */
  .bg-blue { background: #eff6ff; color: #3b82f6; }
  .bg-green { background: #ecfdf5; color: #10b981; }
  .bg-purple { background: #faf5ff; color: #a855f7; }
  .bg-yellow { background: #fefce8; color: #eab308; }

  .kpi-val { display: flex; flex-direction: row; justify-content: space-between; align-items: center; width: 100%; }
  .kpi-val .label { font-size: 0.85rem; font-weight: 600; color: #64748b; text-transform: uppercase; }
  .kpi-val .value { font-size: 1.4rem; font-weight: 800; color: #0f172a; line-height: 1.2; }

</style>
