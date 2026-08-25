<script setup>
import { onMounted } from 'vue';
import { usePqrsStore } from '@/stores/Controllers/pqrs';
import pqrsList from '@/components/pqrs/pqrsList.vue';
import pqrsForm from '@/components/pqrs/pqrsForm.vue';
import pqrsDetails from '@/components/pqrs/pqrsDetails.vue';
import pqrsControl from '@/components/pqrs/pqrsControl.vue';

const store = usePqrsStore();

onMounted(() => {
  store.fetchPqrs();
});

const handleCreatePqr = () => {
  store.showCreateView();
};

const handleViewDetails = (id) => {
  store.showDetailsView(id);
};

const handleBackToList = () => {
  store.showListView();
};

const handleSubmitForm = async () => {
  const success = await store.createPqrs();
  if (success) {
    alert('PQRS Radicada exitosamente.');
    store.showListView();
  } else {
    alert('Ocurrió un error al radicar la solicitud.');
  }
};
</script>

<template>
  <div class="main-view-container">
    
    <!-- Renderizar lista y panel de control por defecto -->
    <template v-if="!store.view_create && !store.view_details">
      <pqrsControl />
      <pqrsList 
        :pqrsList="store.data_pqrs" 
        :isLoading="store.isLoading"
        @viewDetails="handleViewDetails"
        @createPqr="handleCreatePqr"
      />
    </template>

    <!-- Renderizar Formulario de Creación -->
    <template v-if="store.view_create">
      <pqrsForm 
        :formData="store.new_pqrs"
        :isSubmitting="store.isLoading"
        @cancel="handleBackToList"
        @submit="handleSubmitForm"
      />
    </template>

    <!-- Renderizar Detalles -->
    <template v-if="store.view_details">
      <pqrsDetails 
        :pqrsData="store.pqrsDataDetail"
        :isLoading="store.isLoading"
        @back="handleBackToList"
      />
    </template>

  </div>
</template>

<style scoped>
.main-view-container {
  padding: 2.5rem;
  background-color: #f8fafc;
  min-height: calc(100vh - 60px);
}

@media (max-width: 768px) {
  .main-view-container {
    padding: 1.25rem;
  }
}
</style>
