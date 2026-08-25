<script setup>
import { defineProps, defineEmits } from 'vue';
import { usePqrsStore } from '@/stores/Controllers/pqrs';

const storePqrs = usePqrsStore();

const props = defineProps({
  isSubmitting: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['cancel', 'submit']);

const handleSubmit = () => {
  emit('submit');
};
</script>

<template>
  <div class="create-container">
    <main class="form-card" :class="{ inactive: !storePqrs.isValidId }">
      <form @submit.prevent="handleSubmit" class="pqrs-form">

        <!-- SECCIÓN: Detalle del Ticket -->
        <fieldset class="form-section">
          <legend>Detalles de la Radicación</legend>
          <div class="form-grid">
            <div class="input-group">
              <label for="type">Tipo de Solicitud <span class="req">*</span></label>
              <select id="type" v-model="storePqrs.new_pqrs.type" required>
                <option value="Petición">Petición</option>
                <option value="Queja">Queja</option>
                <option value="Reclamo">Reclamo</option>
                <option value="Sugerencia">Sugerencia</option>
                <option value="Denuncia">Denuncia</option>
              </select>
            </div>
            <div class="input-group">
              <label for="topic">Asunto Principal <span class="req">*</span></label>
              <input type="text" id="topic" v-model="storePqrs.new_pqrs.topic" required placeholder="Resumen corto de la solicitud" />
            </div>
            <div class="input-group full-width">
              <label for="description">Descripción Detallada <span class="req">*</span></label>
              <textarea id="description" v-model="storePqrs.new_pqrs.description" rows="5" required placeholder="Escriba aquí los detalles completos del caso..."></textarea>
            </div>
          </div>
        </fieldset>

        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="emit('cancel')">Cancelar</button>
          <button type="submit" class="btn-submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Radicando...' : 'Radicar PQRS' }}
          </button>
        </div>
      </form>
    </main>
  </div>
</template>

<style scoped>
.create-container {
  padding: 0;
  background-color: transparent;
  color: #334155;
  font-family: 'Inter', system-ui, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
