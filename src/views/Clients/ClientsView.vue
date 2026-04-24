<script setup>
import { ref, computed, onUnmounted, nextTick } from 'vue';

// --- ESTADO (STATE) ---
const searchQuery = ref('');
const selectedCategory = ref('Todos');
const selectedClient = ref(null);

// Simulación de Base de Datos de Clientes
const clients = ref([
  { id: 'C-001', name: 'Empresa Alpha S.A.S', phone: '+57 320 123 4567', email: 'contacto@alpha.com', category: 'Premium', status: 'Activo', avatar: 'EA' },
  { id: 'C-002', name: 'Juan Pérez Díaz', phone: '+57 311 987 6543', email: 'juan.perez@correo.com', category: 'Estándar', status: 'Activo', avatar: 'JP' },
  { id: 'C-003', name: 'Constructora Beta', phone: '+57 300 456 7890', email: 'soporte@beta.com', category: 'Riesgo', status: 'Mora', avatar: 'CB' },
  { id: 'C-004', name: 'María Gómez Trujillo', phone: '+57 315 789 1234', email: 'mgomez@correo.com', category: 'Nuevo', status: 'Activo', avatar: 'MG' },
  { id: 'C-005', name: 'Tiendas Delta', phone: '+57 310 654 0987', email: 'admin@delta.co', category: 'Premium', status: 'Inactivo', avatar: 'TD' },
]);

// Chat y Mensajes
const chatMessages = ref([
  { id: 1, sender: 'agent', text: 'Buenos días, me comunico del Call Center de Kairos. ¿Con quién tengo el gusto?', time: '10:00 AM' }
]);
const newMessage = ref('');
const chatContainer = ref(null);

// Grabación de Llamada
const isRecording = ref(false);
const recordingSeconds = ref(0);
let recordingInterval = null;

// --- COMPUTADOS ---
const filteredClients = computed(() => {
  return clients.value.filter(c => {
    const matchCat = selectedCategory.value === 'Todos' || c.category === selectedCategory.value;
    const matchSearch = c.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || c.id.toLowerCase().includes(searchQuery.value.toLowerCase());
    return matchCat && matchSearch;
  });
});

const formattedTime = computed(() => {
  const mins = Math.floor(recordingSeconds.value / 60).toString().padStart(2, '0');
  const secs = (recordingSeconds.value % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
});

// --- MÉTODOS ---
const selectClient = (client) => {
  selectedClient.value = client;
  // Reiniciar chat al cambiar de cliente
  chatMessages.value = [
    { id: Date.now(), sender: 'system', text: `Chat iniciado con ${client.name}`, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ];
  if (isRecording.value) toggleRecording(); // Detener grabación si cambia de cliente
};

const getCategoryClass = (category) => {
  const map = {
    'Premium': 'cat-premium',
    'Estándar': 'cat-standard',
    'Riesgo': 'cat-risk',
    'Nuevo': 'cat-new'
  };
  return map[category] || 'cat-standard';
};

const sendMessage = async () => {
  if (!newMessage.value.trim()) return;
  
  // Agregar mensaje del agente
  const timeStr = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  chatMessages.value.push({ id: Date.now(), sender: 'agent', text: newMessage.value, time: timeStr });
  
  const userMsg = newMessage.value;
  newMessage.value = '';
  scrollToBottom();

  // Simular respuesta del cliente después de 1 segundo
  setTimeout(() => {
    chatMessages.value.push({
      id: Date.now(), 
      sender: 'client', 
      text: `Recibido. Respecto a "${userMsg}", estaré atento a sus indicaciones.`, 
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    });
    scrollToBottom();
  }, 1200);
};

const toggleRecording = () => {
  if (isRecording.value) {
    // Stop
    clearInterval(recordingInterval);
    isRecording.value = false;
    alert(`Llamada grabada exitosamente. Duración temporal: ${formattedTime.value}`);
    recordingSeconds.value = 0;
  } else {
    // Start
    isRecording.value = true;
    recordingSeconds.value = 0;
    recordingInterval = setInterval(() => {
      recordingSeconds.value++;
    }, 1000);
  }
};

const scrollToBottom = () => {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
    }
  });
};

// Limpieza al desmontar
onUnmounted(() => {
  if (recordingInterval) clearInterval(recordingInterval);
});

</script>

<template>
  <div class="crm-layout">
    <!-- COLUMNA IZQUIERDA: Listado y Categorización -->
    <aside class="sidebar-clients">
      <div class="sidebar-header">
        <h2 class="sidebar-title">Directorio de Clientes</h2>
        <div class="filters">
          <input type="text" v-model="searchQuery" placeholder="Buscar cliente..." class="search-input" />
          <div class="category-tabs">
            <button :class="{'active': selectedCategory === 'Todos'}" @click="selectedCategory = 'Todos'">Todos</button>
            <button :class="{'active': selectedCategory === 'Premium'}" @click="selectedCategory = 'Premium'">Premium</button>
            <button :class="{'active': selectedCategory === 'Riesgo'}" @click="selectedCategory = 'Riesgo'">Riesgo</button>
          </div>
        </div>
      </div>

      <div class="client-list">
        <div 
          v-for="client in filteredClients" 
          :key="client.id" 
          class="client-card"
          :class="{ 'selected': selectedClient?.id === client.id }"
          @click="selectClient(client)"
        >
          <div class="client-avatar" :class="getCategoryClass(client.category)">{{ client.avatar }}</div>
          <div class="client-info-mini">
            <h3 class="client-name">{{ client.name }}</h3>
            <p class="client-id">{{ client.id }} • {{ client.phone }}</p>
          </div>
          <span class="category-badge" :class="getCategoryClass(client.category)">{{ client.category }}</span>
        </div>
        
        <div v-if="filteredClients.length === 0" class="empty-list">
          No se encontraron clientes.
        </div>
      </div>
    </aside>

    <!-- COLUMNA DERECHA: Detalles del Cliente Selecto (Chat & Funcionalidades) -->
    <main class="main-workspace">
      <template v-if="selectedClient">
        
        <!-- Header del Workspace -->
        <header class="workspace-header">
          <div class="client-profile">
            <div class="profile-avatar" :class="getCategoryClass(selectedClient.category)">{{ selectedClient.avatar }}</div>
            <div class="profile-details">
              <h2>{{ selectedClient.name }}</h2>
              <div class="profile-meta">
                <span>📧 {{ selectedClient.email }}</span>
                <span>📱 {{ selectedClient.phone }}</span>
                <span class="status-indicator">
                  <span class="dot" :class="selectedClient.status === 'Activo' ? 'bg-green' : 'bg-red'"></span> 
                  {{ selectedClient.status }}
                </span>
              </div>
            </div>
          </div>
          
          <div class="workspace-actions">
            <!-- Botón de Grabación (Simulado) -->
            <button class="btn-record" :class="{'recording': isRecording}" @click="toggleRecording">
              <span v-if="!isRecording">🎙️ Grabar Llamada</span>
              <span v-else class="rec-blink">🔴 Grabando... {{ formattedTime }}</span>
            </button>
          </div>
        </header>

        <!-- Contenedor del Chat (Simulado) -->
        <section class="chat-section">
          <div class="chat-header">
            <h3>💬 Canal de Comunicación Directa</h3>
          </div>
          
          <div class="chat-history" ref="chatContainer">
            <div 
              v-for="msg in chatMessages" 
              :key="msg.id" 
              class="message-bubble"
              :class="msg.sender"
            >
              <div v-if="msg.sender === 'system'" class="msg-system">
                {{ msg.text }} - {{ msg.time }}
              </div>
              <div v-else class="msg-content">
                <p>{{ msg.text }}</p>
                <span class="msg-time">{{ msg.time }}</span>
              </div>
            </div>
          </div>

          <!-- Input de Chat -->
          <form class="chat-input-area" @submit.prevent="sendMessage">
            <input 
              type="text" 
              v-model="newMessage" 
              placeholder="Escribe un mensaje al cliente..." 
              required
            />
            <button type="submit" class="btn-send">Enviar ✈️</button>
          </form>
        </section>

      </template>

      <!-- Estado Vacío -->
      <div v-else class="workspace-empty">
        <div class="empty-icon">👥</div>
        <h2>Seleccione un Cliente</h2>
        <p>Elija un cliente del directorio para ver sus detalles, iniciar una conversación o grabar una llamada.</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* Disposición Principal (2 Columnas) */
.crm-layout {
  display: flex;
  height: calc(100vh - 60px);
  background-color: #f1f5f9;
  font-family: 'Inter', system-ui, sans-serif;
  overflow: hidden;
}

/* --- COLUMNA IZQUIERDA --- */
.sidebar-clients {
  width: 360px;
  background-color: #ffffff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  box-shadow: 2px 0 10px rgba(0,0,0,0.02);
  z-index: 10;
}

.sidebar-header {
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.sidebar-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 1rem 0;
}

.filters {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.search-input {
  width: 100%;
  padding: 0.65rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  outline: none;
  background: #f8fafc;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.search-input:focus { border-color: #3b82f6; }

.category-tabs {
  display: flex;
  background: #f1f5f9;
  padding: 0.25rem;
  border-radius: 0.5rem;
}

.category-tabs button {
  flex: 1;
  background: none;
  border: none;
  padding: 0.4rem 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: #64748b;
  border-radius: 0.35rem;
  cursor: pointer;
  transition: all 0.2s;
}

.category-tabs button.active {
  background: white;
  color: #0f172a;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.client-list {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 0;
}

.client-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  cursor: pointer;
  border-left: 3px solid transparent;
  transition: background-color 0.2s;
}

.client-card:hover { background-color: #f8fafc; }
.client-card.selected {
  background-color: #eff6ff;
  border-left-color: #3b82f6;
}

.client-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.client-info-mini { flex: 1; overflow: hidden; }
.client-name { margin: 0 0 0.2rem 0; font-size: 0.95rem; font-weight: 700; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;}
.client-id { margin: 0; font-size: 0.75rem; color: #64748b; }

.category-badge {
  font-size: 0.65rem;
  padding: 0.2rem 0.5rem;
  border-radius: 1rem;
  font-weight: 700;
  text-transform: uppercase;
}

.empty-list { text-align: center; padding: 2rem; color: #64748b; font-size: 0.9rem; }

/* COLORES CATEGORÍAS */
.cat-premium { background-color: #8b5cf6; color: white; }
.cat-premium.category-badge { background-color: #ede9fe; color: #7c3aed; }

.cat-standard { background-color: #3b82f6; color: white; }
.cat-standard.category-badge { background-color: #eff6ff; color: #2563eb; }

.cat-risk { background-color: #ef4444; color: white; }
.cat-risk.category-badge { background-color: #fef2f2; color: #dc2626; }

.cat-new { background-color: #10b981; color: white; }
.cat-new.category-badge { background-color: #ecfdf5; color: #059669; }

/* --- COLUMNA DERECHA --- */
.main-workspace {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #f8fafc;
  position: relative;
}

.workspace-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #64748b;
  padding: 2rem;
}
.empty-icon { font-size: 4rem; margin-bottom: 1rem; opacity: 0.5; }

/* Header Workspace */
.workspace-header {
  background: white;
  padding: 1.5rem 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
}

.client-profile { display: flex; align-items: center; gap: 1.5rem; }
.profile-avatar { width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 700; }
.profile-details h2 { margin: 0 0 0.5rem 0; font-size: 1.5rem; color: #0f172a; font-weight: 800; }
.profile-meta { display: flex; gap: 1.5rem; font-size: 0.85rem; color: #475569; }

.status-indicator { display: flex; align-items: center; gap: 0.4rem; font-weight: 600; }
.dot { width: 8px; height: 8px; border-radius: 50%; }
.bg-green { background-color: #22c55e; box-shadow: 0 0 0 2px #dcfce3; }
.bg-red { background-color: #ef4444; box-shadow: 0 0 0 2px #fee2e2; }

/* Botón Grabar */
.btn-record {
  background: white; border: 1px solid #cbd5e1; padding: 0.6rem 1.2rem;
  border-radius: 0.5rem; font-weight: 600; color: #334155; cursor: pointer;
  transition: all 0.2s; display: flex; align-items: center; gap: 0.5rem;
}
.btn-record:hover { background: #f1f5f9; border-color: #94a3b8; }
.btn-record.recording {
  background-color: #fef2f2; border-color: #ef4444; color: #ef4444;
}
.rec-blink { animation: blink 1.5s infinite; }
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }

/* Chat Section */
.chat-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

.chat-header h3 { margin: 0 0 1rem 0; font-size: 1rem; color: #64748b; font-weight: 600; text-transform: uppercase;}

.chat-history {
  flex: 1;
  background: white;
  border-radius: 1rem 1rem 0 0;
  border: 1px solid #e2e8f0;
  border-bottom: none;
  padding: 1.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Burbujas */
.message-bubble { display: flex; width: 100%; }
.message-bubble.system { justify-content: center; }
.message-bubble.agent { justify-content: flex-end; }
.message-bubble.client { justify-content: flex-start; }

.msg-system { background: #f1f5f9; color: #64748b; font-size: 0.75rem; padding: 0.3rem 0.8rem; border-radius: 1rem; }

.msg-content {
  max-width: 70%;
  padding: 0.8rem 1.2rem;
  border-radius: 1rem;
  position: relative;
}

.agent .msg-content { background-color: #3b82f6; color: white; border-bottom-right-radius: 0; }
.client .msg-content { background-color: #f1f5f9; color: #0f172a; border-bottom-left-radius: 0; }

.msg-content p { margin: 0; font-size: 0.95rem; line-height: 1.4; }
.msg-time { display: block; font-size: 0.7rem; margin-top: 0.4rem; text-align: right; opacity: 0.8; }
.agent .msg-time { color: #bfdbfe; }
.client .msg-time { color: #94a3b8; }

/* Input Chat */
.chat-input-area {
  display: flex;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0 0 1rem 1rem;
  padding: 0.75rem;
  gap: 0.5rem;
}

.chat-input-area input {
  flex: 1; border: none; outline: none; padding: 0.5rem; font-size: 0.95rem;
}
.btn-send {
  background: #3b82f6; color: white; border: none; border-radius: 0.5rem;
  padding: 0.5rem 1.25rem; font-weight: 600; cursor: pointer; transition: 0.2s;
}
.btn-send:hover { background: #2563eb; }

/* REGLAS MOBILE */
@media (max-width: 900px) {
  .crm-layout { flex-direction: column; height: auto; min-height: 100vh; }
  .sidebar-clients { width: 100%; max-height: 40vh; overflow-y: auto; border-right: none; border-bottom: 1px solid #e2e8f0; }
  .workspace-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
  .profile-meta { flex-direction: column; gap: 0.5rem; }
  .chat-section { height: 60vh; padding: 1rem; }
}
</style>
