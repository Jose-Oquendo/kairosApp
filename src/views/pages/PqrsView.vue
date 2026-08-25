<script setup>
// import { onMounted } from 'vue';
import { usePqrsStore } from '@/stores/Controllers/pqrs';
// import pqrsList from '@/components/pqrs/pqrsList.vue';
import pqrsForm from '@/components/pqrs/pqrsForm.vue';
// import pqrsDetails from '@/components/pqrs/pqrsDetails.vue';
// import pqrsControl from '@/components/pqrs/pqrsControl.vue';

const storePqrs = usePqrsStore();

// onMounted(() => {
//   storePqrs.fetchPqrs();
// });

// const handleCreatePqr = () => {
//   storePqrs.showCreateView();
// };

// const handleViewDetails = (id) => {
//   storePqrs.showDetailsView(id);
// };

const handleBackToList = () => {
  storePqrs.showListView();
};

const handleSubmitForm = async () => {
  const success = await storePqrs.createPqrs();
  if (success) {
    alert('PQRS Radicada exitosamente.');
    storePqrs.showListView();
  } else {
    alert('Ocurrió un error al radicar la solicitud.');
  }
};

const erase_all = () => {
  storePqrs.clear_client();
  storePqrs.data_pqrs = [];
  storePqrs.view_details = false;
  // state.razon = "";
  // state.files = [];
  // state.docs = null;
};

</script>

<template>
  <main class="panel-container">
    <div class="page-header">
      <div class="title-section">
        <h1 class="page-title">{{ storePqrs.pagetitle || "Radicar Nueva Solicitud" }}</h1>
        <p class="page-subtitle">{{ storePqrs.subtitle || "Ingrese los datos para registrar una Petición, Queja, Reclamo o Sugerencia." }}</p>
      </div>
    </div>
    <div class="line-decoration"></div>
    <section class="panel-pqrs">
      <div>
        <form class="pqrs-form" >
          <fieldset class="form-section">
            <legend>Información del Ciudadano</legend>
            <div class="">
              <div class="input-group">
                <label for="citizenId">Documento de Identidad <span class="req">*</span></label>
                <div class="input-action">
                  <input type="text" id="citizenId" v-model="storePqrs.new_pqrs.citizenId" required placeholder="C.C. o NIT" />
                  <button type="button" class="btn btn-primary" @click="storePqrs.searchClient"><i class="bi bi-search"></i></button>
                </div>
              </div>
            </div>
            <div class="alert alert-primary" v-if="!storePqrs.isValidId">
              <span v-if="storePqrs.data_client.client == 'new'">
                El cliente no se encuentra registrado en el sistema. Por favor, complete los datos del ciudadano para continuar con la radicación.
              </span>
              <span v-else>
                Digite la cedula del cliente y presione el botón de búsqueda para validar la información antes de continuar con la radicación.
              </span>
            </div>
            <div class="form-card my-2" :class="{ inactive: !storePqrs.isValidId }">
              <div class="form-grid">
                <div class="input-group">
                  <label for="citizenName">Nombre Completo <span class="req">*</span></label>
                  <input type="text" id="citizenName" v-model="storePqrs.new_pqrs.citizenName" required placeholder="Ej. Juan Pérez" />
                </div>
                <div class="input-group">
                  <label for="email">Correo Electrónico <span class="req">*</span></label>
                  <input type="email" id="email" v-model="storePqrs.new_pqrs.email" required placeholder="Ej. correo@dominio.com" />
                </div>
              </div>
            </div>
          </fieldset>
        </form>
      </div>
      <div>
        <pqrsForm
          :isSubmitting="storePqrs.isLoading"
          @cancel="handleBackToList"
          @submit="handleSubmitForm"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.panel-pqrs {
  display: grid;
  grid-template-columns: 2fr 2fr;
  width: 100%;
  gap: 20px;
}

</style>
