import { defineStore } from 'pinia';
import api from '@/stores/axios';

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    metrics: {
      totalCalls: 0,
      answeredCalls: 0,
      missedCalls: 0,
      activePqrs: 0,
      resolvedPqrs: 0,
      pendingPqrs: 0
    },
    recentPqrs: [],
    isLoading: false,
    error: null
  }),

  actions: {
    /**
     * Fetch dashboard statistics from the PHP API
     * Simula la obtención de métricas JSON desde el backend.
     */
    async fetchDashboardData() {
      this.isLoading = true;
      this.error = null;
      try {
        /*
          CÓDIGO DE PRODUCCIÓN (Descomentar y ajustar ruta cuando la API PHP esté lista)
          El backend debe estar alojado en la estructura MVC /api/src/...
          
          const response = await api.get('Main/Controllers/DashboardController.php?action=getMetrics');
          this.metrics = response.data.data.metrics;
          this.recentPqrs = response.data.data.recentPqrs;
        */

        // MOCK DE EJEMPLO: Simularemos el retraso de una petición a la base de datos
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Estructura de respuesta JSON esperada desde el backend PHP
        const mockResponseJSON = {
          "status": "success",
          "data": {
            "metrics": {
              "totalCalls": 1245,
              "answeredCalls": 1100,
              "missedCalls": 145,
              "activePqrs": 320,
              "resolvedPqrs": 1540,
              "pendingPqrs": 45
            },
            "recentPqrs": [
              { "id": "PQ-1021", "type": "Queja", "user": "Juan Pérez", "date": "2026-03-21 10:30 AM", "status": "Pendiente" },
              { "id": "PQ-1022", "type": "Reclamo", "user": "Maria Gómez", "date": "2026-03-20 02:15 PM", "status": "En Proceso" },
              { "id": "PQ-1023", "type": "Petición", "user": "Carlos Ruiz", "date": "2026-03-19 11:45 AM", "status": "Resuelto" },
              { "id": "PQ-1024", "type": "Sugerencia", "user": "Ana Torres", "date": "2026-03-18 09:10 AM", "status": "Pendiente" },
              { "id": "PQ-1025", "type": "Petición", "user": "Empresa S.A.S", "date": "2026-03-17 04:20 PM", "status": "Resuelto" }
            ]
          },
          "message": "Datos de dashboard obtenidos exitosamente."
        };

        this.metrics = mockResponseJSON.data.metrics;
        this.recentPqrs = mockResponseJSON.data.recentPqrs;
        
      } catch (err) {
        this.error = 'Error al cargar los datos del dashboard. Por favor, verifique la conexión.';
        console.error('Error fetching dashboard JSON payload:', err);
      } finally {
        this.isLoading = false;
      }
    }
  }
});
