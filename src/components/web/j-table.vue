<script setup>
   const props = defineProps({
      data: {
        type: Array,
        required: true,
        default: () => [] // Si no mandan nada, por defecto es un array vacío
      }
    });
</script>
<template lang="html">
  <div class="table-responsive">
    <table class="modern-table">
      <thead>
        <tr>
          <th v-for="header in props.data" :key="header">
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <slot></slot>
      </tbody>
    </table>
  </div>
</template>
<style scoped>

.table-responsive { overflow-x: auto; }

.modern-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.modern-table th {
  padding: 1rem 1.5rem;
  background: #f8fafc;
  font-size: 0.8rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  border-bottom: 2px solid #e2e8f0;
}

.modern-table td {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
}

.modern-table tbody tr:hover {
  background-color: #f8fafc;
}

</style>
