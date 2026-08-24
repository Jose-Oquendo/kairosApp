import { defineStore } from "pinia";
import api from "@/stores/axios"; // Importamos nuestra instancia configurada
import hashPasswordNative from "@/stores/utils";

export const useEmployeesStore = defineStore("employees", {
  state: () => ({
    pagetitle: "",
    subtitle: "",
    /*collections*/
    data_employees: [],
    new_employee: {
      id: "",
      usuario: "",
      name: "",
      lastName: "",
      identityCard: "",
      email: "",
      role: "Operador T1",
      department: "Atención Peticiones",
      prevPassword: "",
      tempPassword: "",
      contractType: "Indefinido",
    },
    global_stats: {
      totalEmployees: 0,
      activeAgents: 0,
      avgResolutionTime: "0h",
      avgRating: 0.0,
    },
    /*variables*/
    selectedEmployeeId: "0",
    searchQuery: "",
    /*validations*/
    view_details: false,
    view_create: false,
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
        const res = await api.get("/main/MainEmployees.php", {
          params: { op: "listEmployees", filter: "", limit: 10 },
        });

        if (res.status == 200 && res.data.message == "success") {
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
        this.error = "Error parsing JSON test data o conectando a la base de datos de empleados.";
        console.error(err);
      } finally {
        this.isLoading = false;
      }
    },

    async getEmployeeById(id) {
      if (id === undefined || id === null || id === "") {
        console.error("Invalid employee ID provided:", id);
        return null; // Retorna null si el ID es inválido
      }
      // return this.data_employees.find((emp) => emp.id === id);
      this.error = null;

      let dataEmp = this.data_employees.find((emp) => emp.id === id);
      try {
        const res = await api.get("/main/MainEmployees.php", {
          params: { op: "EmployeeInfo", idemployee: id },
        });

        if (res.status == 200 && res.data.message == "success") {
          const rawJsonData = `
          {
            "status": "success",
            "data": ${JSON.stringify(res.data.payload)}
          }`;

          const parsed = JSON.parse(rawJsonData);
          dataEmp = parsed.data.employees;
        }
      } catch (err) {
        this.error = "Error parsing JSON test data o conectando a la base de datos de empleados.";
        console.error(err);
      }

      console.log("Employee data fetched by ID:", dataEmp);
      return dataEmp;
    },

    async saveEmployee() {
      this.isLoading = true;
      this.error = null;
      let pass = await hashPasswordNative(this.new_employee.tempPassword);
      try {
        const res = await api.post("/main/MainEmployees.php", {
          op: "newEmployee",
          data: {
            ...this.new_employee,
            password: pass,
          },
        });
        if (res.status == 200 && res.data.message == "success") {
          // Aquí podríamos agregar el nuevo empleado a data_employees o recargar la lista
          await this.cleanEditForm();
          if (res.data.payload["message"] == "success") {
            await this.fetchEmployees(); // Recargar la lista después de crear un nuevo empleado
            alert("Empleado guardado exitosamente");
          } else {
            alert("Error al guardar el empleado: " + res.data.payload["message"]);
          }
        }
      } catch (err) {
        this.error = "Error parsing JSON test data o conectando a la base de datos de empleados.";
        console.error(err);
      } finally {
        this.isLoading = false;
      }
    },

    async populateEditForm(employee) {
      this.new_employee.id = employee.id;
      this.new_employee.usuario = employee.usuario;
      this.new_employee.name = employee.first_name;
      this.new_employee.lastName = employee.last_name;
      this.new_employee.identityCard = employee.identitycard;
      this.new_employee.email = employee.email;
      this.new_employee.role = employee.role;
      this.new_employee.department = employee.department;
      this.new_employee.contractType = employee.contracttype;
      this.new_employee.prevPassword = employee.prevpassword;
    },

    cleanEditForm() {
      this.new_employee = {
        id: "",
        usuario: "",
        name: "",
        lastName: "",
        identityCard: "",
        email: "",
        role: "Operador T1",
        department: "Atención Peticiones",
        prevPassword: "",
        tempPassword: "",
        contractType: "Indefinido",
      };
    },
  },
});
