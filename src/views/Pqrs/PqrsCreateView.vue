<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const isSubmitting = ref(false);

const formData = ref({
  type: 'Petición',
  topic: '',
  citizenName: '',
  citizenId: '',
  email: '',
  description: ''
});

/**
 * Función simulada para enviar el formulario al backend PHP (Controller).
 */
const submitPqrs = async () => {
  isSubmitting.value = true;
  try {
    // Aquí iría el axios.post('/api/src/Main/Controllers/PqrsController.php')
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert('PQRS Radicada exitosamente. El ticket ha sido generado.');
    router.push('/pqrs/list');
  } catch (error) {
    alert('Ocurrió un error al radicar la solicitud.');
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div class="create-container">
    <header class="form-header">
      <button class="btn-back" @click="router.back()">← Regresar</button>
      <h1 class="title">Radicar Nueva Solicitud</h1>
      <p class="subtitle">Ingrese los datos para registrar una Petición, Queja, Reclamo o Sugerencia.</p>
    </header>

    <main class="form-card">
      <form @submit.prevent="submitPqrs" class="pqrs-form">
        <!-- SECCIÓN: Datos de contacto -->
        <fieldset class="form-section">
          <legend>Información del Ciudadano</legend>
          <div class="form-grid">
            <div class="input-group">
              <label for="citizenName">Nombre Completo <span class="req">*</span></label>
              <input type="text" id="citizenName" v-model="formData.citizenName" required placeholder="Ej. Juan Pérez" />
            </div>
            <div class="input-group">
              <label for="citizenId">Documento de Identidad <span class="req">*</span></label>
              <input type="text" id="citizenId" v-model="formData.citizenId" required placeholder="C.C. o NIT" />
            </div>
            <div class="input-group full-width">
              <label for="email">Correo Electrónico <span class="req">*</span></label>
              <input type="email" id="email" v-model="formData.email" required placeholder="Ej. correo@dominio.com" />
            </div>
          </div>
        </fieldset>

        <!-- SECCIÓN: Detalle del Ticket -->
        <fieldset class="form-section">
          <legend>Detalles de la Radicación</legend>
          <div class="form-grid">
            <div class="input-group">
              <label for="type">Tipo de Solicitud <span class="req">*</span></label>
              <select id="type" v-model="formData.type" required>
                <option value="Petición">Petición</option>
                <option value="Queja">Queja</option>
                <option value="Reclamo">Reclamo</option>
                <option value="Sugerencia">Sugerencia</option>
              </select>
            </div>
            <div class="input-group">
              <label for="topic">Asunto Principal <span class="req">*</span></label>
              <input type="text" id="topic" v-model="formData.topic" required placeholder="Resumen corto de la solicitud" />
            </div>
            <div class="input-group full-width">
              <label for="description">Descripción Detallada <span class="req">*</span></label>
              <textarea id="description" v-model="formData.description" rows="5" required placeholder="Escriba aquí los detalles completos del caso..."></textarea>
            </div>
          </div>
        </fieldset>

        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="router.push('/pqrs/list')">Cancelar</button>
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
  padding: 2.5rem;
  background-color: #f8fafc;
  min-height: calc(100vh - 60px);
  color: #334155;
  font-family: 'Inter', system-ui, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.form-header {
  width: 100%;
  max-width: 800px;
  margin-bottom: 2rem;
}

.btn-back {
  background: none;
  border: none;
  color: #64748b;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  margin-bottom: 1rem;
  transition: color 0.2s;
}

.btn-back:hover { color: #0f172a; }

.title { font-size: 1.8rem; font-weight: 700; color: #0f172a; margin-bottom: 0.5rem; }
.subtitle { color: #64748b; font-size: 1rem; }

.form-card {
  width: 100%;
  max-width: 800px;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  padding: 2.5rem;
  border: 1px solid #f1f5f9;
}

.form-section {
  border: none;
  padding: 0;
  margin: 0 0 2rem 0;
}

.form-section legend {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #f1f5f9;
  width: 100%;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.full-width { grid-column: 1 / -1; }

.input-group label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #475569;
  margin-bottom: 0.5rem;
}

.req { color: #ef4444; }

.input-group input,
.input-group select,
.input-group textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  font-size: 0.95rem;
  outline: none;
  font-family: inherit;
  transition: border-color 0.2s;
  background-color: #f8fafc;
}

.input-group input:focus,
.input-group select:focus,
.input-group textarea:focus {
  border-color: #3b82f6;
  background-color: white;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #e2e8f0;
}

.btn-cancel {
  background: transparent;
  border: 1px solid #cbd5e1;
  color: #64748b;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-cancel:hover { background: #f1f5f9; }

.btn-submit {
  background-color: #10b981;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.3);
  transition: background-color 0.2s, transform 0.2s;
}

.btn-submit:hover:not(:disabled) {
  background-color: #059669;
  transform: translateY(-2px);
}

.btn-submit:disabled {
  background-color: #94a3b8;
  cursor: not-allowed;
  box-shadow: none;
}

/* REGLAS MOBILE (Constraint final) */
@media (max-width: 768px) {
  .create-container { padding: 1.25rem; }
  .form-card { padding: 1.5rem; }
  .form-grid { grid-template-columns: 1fr; }
  .form-actions { flex-direction: column; }
  .btn-submit, .btn-cancel { width: 100%; }
}
</style>
