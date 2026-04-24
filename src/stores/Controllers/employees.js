import { defineStore } from 'pinia';
import api from '@/stores/axios'; // Importamos nuestra instancia configurada

export const useEmployeesStore = defineStore('employees', {
  state: () => ({
    /*collections*/
    data_employees: [],
    new_employee: {
      name: '', lastName: '',identityCard: '', email: '', role: 'Operador T1',
      department: 'Atención Peticiones', contractType: 'Indefinido',
      tempPassword: ''
    },
    global_stats: {
      totalEmployees: 0,
      activeAgents: 0,
      avgResolutionTime: '0h',
      avgRating: 0.0
    },
    /*variables*/
    /*validations*/
    isLoading: false,
    error: null,
  }),

  actions: {
    /**
     * MOCK: Carga de lista de empleados (Operadores, Supervisores) desde PHP (Backend) JSON.
     */
    async fetchEmployees() {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await api.get('/main/MainEmployees.php', { params: { op: 'listEmployees', filter: '', limit: 10 } });
        console.log(res.status);
        console.log(res.data.message);
        if(res.status == 200 && res.data.message == 'success') {

          console.log(res.data.payload);
          // Estructura de respuesta Mock en JSON
          const rawJsonData = `
          {
            "status": "success",
            "data": ${JSON.stringify(res.data.payload)}
          }`;

          const parsed = JSON.parse(rawJsonData);
          this.data_employees = parsed.data.employees;
          this.global_stats = parsed.data.stats;
        }
      } catch (err) {
        this.error = 'Error parsing JSON test data o conectando a la base de datos de empleados.';
        console.error(err);
      } finally {
        this.isLoading = false;
      }
    },

    async createEmployee() {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await api.post('/main/MainEmployees.php', {
          op: 'newEmployee',
          data: this.new_employee
        });
        if(res.status == 200 && res.data.message == 'success') {
          // Aquí podríamos agregar el nuevo empleado a data_employees o recargar la lista
          if(res.data.payload['message'] == 'success') {
            await this.fetchEmployees(); // Recargar la lista después de crear un nuevo empleado
            alert('Empleado creado exitosamente');
          } else {
            alert('Error al crear el empleado: ' + res.data.payload['message']);
          }
        }
      } catch (err) {
        this.error = 'Error parsing JSON test data o conectando a la base de datos de empleados.';
        console.error(err);
      } finally {
        this.isLoading = false;
      }
    },

    getEmployeeById(id) {
      return this.data_employees.find(emp => emp.id === id);
    }
  }
});
