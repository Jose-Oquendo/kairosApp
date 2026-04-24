<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useEmployeesStore } from '@/stores/Controllers/employees';
import { useAuthStore } from '@/stores/auth';

const employeesStore = useEmployeesStore();
const authStore = useAuthStore();

const router = useRouter();

const setTempPassword = async () => {
  let pwd = await authStore.generatePassword();
  employeesStore.new_employee.tempPassword = pwd;
};

/********************internal data********************/
const isSaving = ref(false);


const handleCreate = async () => {
  isSaving.value = true;
  // Simulación de validación post al UserController / PHP Backend
  setTimeout(() => {
    isSaving.value = false;
    employeesStore.createEmployee(); // Llamada al método del store para crear el empleado
    router.push('/employees/list');
  }, 1000);
};
</script>

<template>
  <div>

  </div>
  <div class="create-emp-container">
    <header class="form-header">
      <button class="btn-back" @click="router.back()">← Regresar a Lista</button>
      <h1>Alta de Nuevo Empleado / Operador</h1>
      <p>Complete el registro del nuevo usuario en el sistema. Los permisos y claves temporales serán otorgados inmediatamente.</p>
    </header>
    {{ employeesStore.new_employee }}
    <div class="form-wrapper">
      <form @submit.prevent="handleCreate" class="form-body">
        <!-- Información Personal -->
        <fieldset class="form-section">
          <legend>📋 Información Personal</legend>
          <div class="grid-2">
            <div class="input-block">
              <label>Nombres Completos <span class="req">*</span></label>
              <input type="text" v-model="employeesStore.new_employee.name" required placeholder="Ej: Diana Reyes" />
            </div>
            <div class="input-block">
              <label>Apellidos Completos <span class="req">*</span></label>
              <input type="text" v-model="employeesStore.new_employee.lastName" required placeholder="Ej: Reyes Gómez" />
            </div>
            <div class="input-block">
              <label>Cédula / Documento <span class="req">*</span></label>
              <input type="text" v-model="employeesStore.new_employee.identityCard" required placeholder="Ej: 100200300" />
            </div>
          </div>
        </fieldset>

        <!-- Información Operativa -->
        <fieldset class="form-section">
          <legend>⚙️ Asignación Corporativa de Sistema</legend>
          <div class="grid-2">
            <div class="input-block">
              <label>Correo Electrónico Laboral <span class="req">*</span></label>
              <input type="email" v-model="employeesStore.new_employee.email" required placeholder="nombre@kairos.app" />
            </div>
            <div class="input-block">
              <label>Rol de Acceso <span class="req">*</span></label>
              <select v-model="employeesStore.new_employee.role" required>
                <option value="Operador T1">Operador Nivel 1</option>
                <option value="Agente T2">Agente Soporte Avanzado Nivel 2</option>
                <option value="Supervisor">Supervisor de Cuadrilla PQRS</option>
                <option value="Administrador">Administrador Global</option>
              </select>
            </div>
            <div class="input-block">
              <label>Área o Departamento</label>
              <select v-model="employeesStore.new_employee.department">
                <option value="Atención Peticiones">Atención Peticiones</option>
                <option value="Soporte Quejas">Soporte Quejas Especializado</option>
                <option value="Facturación y Reclamos">Facturación y Reclamos</option>
                <option value="Gerencia PQRS">Gerencia Institucional</option>
              </select>
            </div>
            <div class="input-block">
              <label>Tipo de Contratación</label>
              <select v-model="employeesStore.new_employee.contractType">
                <option value="Indefinido">Término Indefinido</option>
                <option value="Fijo">Término Fijo (Anual)</option>
                <option value="OPS">Prestación de Servicios (OPS)</option>
              </select>
            </div>
          </div>
        </fieldset>

        <!-- Credenciales -->
        <fieldset class="form-section">
          <legend>🔑 Credenciales de Seguridad</legend>
          <div class="input-block">
            <label>Contraseña Temporal (Generador de Token)</label>
            <div class="pwd-group">
              <input type="text" v-model="employeesStore.new_employee.tempPassword" required placeholder="Clic en Generar..."/>
              <button type="button" class="btn-generate" @click="setTempPassword">Generar Automática</button>
            </div>
            <span class="helper-text">Esta clave caducará en 24 horas y el empleado deberá cambiarla en su primer login.</span>
          </div>
        </fieldset>

        <div class="form-actions">
          <button type="button" class="btn-hollow" @click="router.back()">Cancelar Proceso</button>
          <button type="submit" class="btn-solid" :disabled="isSaving">
            {{ isSaving ? 'Guardando Registro...' : 'Otorgar Acceso y Guardar' }}
          </button>
        </div>

      </form>
    </div>
  </div>
</template>

<style scoped>
.create-emp-container { padding: 3rem 1.5rem; background-color: #f1f5f9; min-height: 100vh; display: flex; flex-direction: column; justify-content: center; font-family: 'Inter', sans-serif;}
.form-wrapper { width: 95%; background: white; border-radius: 1rem; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05); padding: 3rem;}

.form-header { margin-bottom: 2.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid #e2e8f0; }
.btn-back { background: transparent; border: none; color: #64748b; font-weight: 600; padding: 0; margin-bottom: 1rem; cursor: pointer; transition: color 0.2s;}
.btn-back:hover { color: #0f172a; }
.form-header h1 { font-size: 1.8rem; font-weight: 800; color: #0f172a; margin: 0 0 0.5rem 0; }
.form-header p { margin: 0; color: #64748b; font-size: 0.95rem; line-height: 1.5; }

.form-section { border: none; padding: 0; margin-bottom: 2.5rem; }
.form-section legend { font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-bottom: 1rem; display: block; width: 100%; border-bottom: 2px solid #f1f5f9; padding-bottom: 0.75rem;}

.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }

.input-block label { display: block; font-size: 0.85rem; font-weight: 600; color: #475569; margin-bottom: 0.5rem; }
.req { color: #ef4444; }

.input-block input, .input-block select {
  width: 100%; padding: 0.8rem 1rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; font-size: 0.95rem; background-color: #f8fafc; font-family: inherit; transition: 0.2s; box-sizing: border-box;
}
.input-block input:focus, .input-block select:focus { border-color: #3b82f6; background-color: white; outline: none; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1); }

.pwd-group { display: flex; gap: 0.5rem; }
.btn-generate { background: #1e293b; color: white; border: none; padding: 0 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: 0.2s;}
.btn-generate:hover { background: #0f172a; }
.helper-text { font-size: 0.75rem; color: #94a3b8; display: block; margin-top: 0.5rem; }

.form-actions { display: flex; justify-content: flex-end; gap: 1rem; border-top: 1px solid #e2e8f0; padding-top: 2rem; margin-top: 1rem; }
.btn-hollow { background: white; border: 1.5px solid #cbd5e1; color: #475569; padding: 0.8rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: 0.2s;}
.btn-hollow:hover { background: #f8fafc; border-color: #94a3b8; }
.btn-solid { background: #2563eb; color: white; border: none; padding: 0.8rem 2rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.3); transition: 0.2s; }
.btn-solid:hover:not(:disabled) { background: #1d4ed8; }
.btn-solid:disabled { background: #94a3b8; box-shadow: none; cursor:not-allowed;}

/* REGLAS MOBILE (Constraint final) */
@media (max-width: 768px) {
  .create-emp-container { padding: 1.5rem; }
  .form-wrapper { padding: 2rem; }
  .grid-2 { grid-template-columns: 1fr; }
  .pwd-group { flex-direction: column; }
  .btn-generate { padding: 0.8rem; }
  .form-actions { flex-direction: column-reverse; }
  .btn-hollow, .btn-solid { width: 100%; text-align: center; }
}
</style>
