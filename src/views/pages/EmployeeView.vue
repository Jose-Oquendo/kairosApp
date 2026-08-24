<script setup lang='ts'>
import { onMounted } from 'vue';
import { useEmployeesStore } from '@/stores/Controllers/employees';
import EmployeesList from '@/components/employees/employeesList.vue';
import EmployeesForm from '@/components/employees/employeesForm.vue';
import EmployeesDetails from '@/components/employees/employeesDetails.vue';
import EmployeesControl from '@/components/employees/employeesControl.vue';

const employeesStore = useEmployeesStore();
// let view_details = ref(employeesStore.view_details);

onMounted(() => {
  employeesStore.fetchEmployees();
});

</script>

<template>
  <main class="panel-container">
    <div class="page-header">
      <div class="title-section">
        <h1 class="page-title">{{ employeesStore.pagetitle || "Gestión de Operadores y Rendimiento" }}</h1>
        <p class="page-subtitle">{{ employeesStore.subtitle || "Personal activo del Call Center. Evalúa sus métricas laborales y administra usuarios." }}</p>
      </div>
    </div>
    <div class="line-decoration"></div>



    <section v-if="!employeesStore.view_create">
      <div v-if="!employeesStore.view_details">
        <div>
          <!-- KPIs Globales -->
          <EmployeesControl />
          <div class="employees-workspace">
            <!-- form page -->
            <div class="table-toolbar">
              <div class="search-box">
                <span class="search-icon">🔍</span>
                <input type="text" v-model="employeesStore.searchQuery" placeholder="Buscar por nombre, UID o rol..." />
              </div>
              <div class="action-section">
                <button class="btn btn-primary" @click="employeesStore.view_create = true">+ Registrar Empleado</button>
              </div>
            </div>
            <!-- list item -->
            <EmployeesList />
          </div>
        </div>
      </div>
      <!-- ------------------------ -->
      <div v-if="employeesStore.view_details">
        <div>
          <!-- detailspage -->
          <EmployeesDetails :id="employeesStore.selectedEmployeeId"/>
        </div>
      </div>
    </section>
    <section v-if="employeesStore.view_create">
      <!-- create -->
      <EmployeesForm />
    </section>
  </main>
</template>

<style scoped>

/* Tabla WorkSpace */
.employees-workspace {
  background: white; border-radius: 1rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;
  overflow: hidden;
}

.table-toolbar { padding: 1.5rem; border-bottom: 1px solid #e2e8f0; background: #fafbfc; display: flex; align-items: center; justify-content: space-between; }
.search-box {
  display: flex; align-items: center; background: white; border: 1px solid #cbd5e1; border-radius: 0.5rem;
  padding: 0.5rem 1rem; width: 100%; max-width: 400px;
}
.search-icon { margin-right: 0.5rem; opacity: 0.6; }
.search-box input { border: none; outline: none; width: 100%; font-size: 0.95rem; }

</style>
