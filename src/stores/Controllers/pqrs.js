import { defineStore } from "pinia";
// import api from "@/stores/axios"; // Asumiendo que existe

export const usePqrsStore = defineStore("pqrs", {
  state: () => ({
    pagetitle: "",
    subtitle: "",
    // /*collections*/
    // data_pqrs: [],
    conceptos: [],
    // pqrsDataDetail: null, // Guardar el detalle cuando se ve uno específico
    data_client: {
      id: "",
      client: "",
      name: "",
      cel: "",
      tel: "",
      email: "",
      address: "",
      neighborhood: "",
      town: "",
    },
    new_pqrs: {
      type: "Petición",
      topic: "",
      citizenName: "",
      citizenId: "",
      email: "",
      description: "",
    },
    // /*variables*/
    // selectedPqrId: "0",
    // searchQuery: "",
    // /*validations*/
    // view_details: false,
    isLoading: false,
    error: null,
  }),
  getters: {
    isValidId: (state) => {
      const { client, ...fields } = state.data_client;
      const comprobateFields = Object.values(fields).every(
        (val) => val !== null && val.trim() !== "",
      );
      // Caso 1: Si 'client' tiene valor, es válido (true)
      if (client == "new") {
        return comprobateFields;
      } else if (client && client.trim() !== "") {
        return true;
      }
      // Caso 2: Si 'client' está vacío, TODOS los demás campos deben tener texto
      return comprobateFields;
    },
  },
  actions: {
    async searchClient() {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await api.get("/main/MainPqrs.php", {
          params: { op: "getClient", client: this.data_client.id },
        });

        if (res.status == 200 && res.data.message == "success") {
          console.log(res.data.payload);
          // // Estructura de respuesta Mock en JSON
          // const rawJsonData = `
          // {
          //   "status": "success",
          //   "data": ${JSON.stringify(res.data.payload)}
          // }`;

          // const parsed = JSON.parse(rawJsonData);
          // this.data_employees = parsed.data.employees;
          // this.global_stats = parsed.data.stats;
        }
      } catch (err) {
        this.error = "Error parsing JSON test data o conectando a la base de datos de empleados.";
        console.error(err);
      } finally {
        this.isLoading = false;
      }
    }
    // async fetchPqrs() {
    //   this.isLoading = true;
    //   this.error = null;
    //   try {
    //     // Mocked response for now
    //     await new Promise((resolve) => setTimeout(resolve, 600));
    //     this.data_pqrs = [
    //       {
    //         id: "PQ-1001",
    //         topic: "Falla en plataforma web",
    //         type: "Queja",
    //         status: "En Proceso",
    //         date: "2026-03-21",
    //         citizen: "Juan Pérez",
    //       },
    //       {
    //         id: "PQ-1002",
    //         topic: "Cobro injustificado",
    //         type: "Reclamo",
    //         status: "Pendiente",
    //         date: "2026-03-20",
    //         citizen: "María Gómez",
    //       },
    //       {
    //         id: "PQ-1003",
    //         topic: "Certificado de paz y salvo",
    //         type: "Petición",
    //         status: "Resuelto",
    //         date: "2026-03-19",
    //         citizen: "Carlos Ruiz",
    //       },
    //       {
    //         id: "PQ-1004",
    //         topic: "Mejorar horario de atención",
    //         type: "Sugerencia",
    //         status: "Pendiente",
    //         date: "2026-03-18",
    //         citizen: "Ana Torres",
    //       },
    //     ];
    //   } catch (err) {
    //     this.error = "Error cargando PQRS.";
    //     console.error(err);
    //   } finally {
    //     this.isLoading = false;
    //   }
    // },

    // async createPqrs() {
    //   this.isLoading = true;
    //   this.error = null;
    //   try {
    //     // Mock request
    //     await new Promise((resolve) => setTimeout(resolve, 1000));
    //     // Reset form after submit
    //     this.new_pqrs = {
    //       type: "Petición",
    //       topic: "",
    //       citizenName: "",
    //       citizenId: "",
    //       email: "",
    //       description: "",
    //     };
    //     // Refresh list
    //     await this.fetchPqrs();
    //     return true; // Success
    //   } catch (err) {
    //     this.error = "Error creando PQRS.";
    //     console.error(err);
    //     return false;
    //   } finally {
    //     this.isLoading = false;
    //   }
    // },

    // async fetchPqrDetails(id) {
    //   this.isLoading = true;
    //   this.error = null;
    //   try {
    //     // Mock request for details
    //     await new Promise((resolve) => setTimeout(resolve, 800));
    //     this.pqrsDataDetail = {
    //       id: id,
    //       type: "Queja",
    //       status: "En Proceso",
    //       date: "2026-03-21 10:30 AM",
    //       citizenName: "Juan Pérez",
    //       citizenId: "1020304050",
    //       email: "juan.perez@example.com",
    //       topic: "Falla persistente en plataforma",
    //       description:
    //         "Llevo tres días intentando ingresar al sistema y siempre me arroja un error 500 temporal. Necesito respuesta urgente.",
    //       timeline: [
    //         {
    //           date: "2026-03-21 10:30 AM",
    //           user: "Sistema",
    //           action: "Radicación generada exitosamente.",
    //           icon: "📩",
    //         },
    //         {
    //           date: "2026-03-21 11:00 AM",
    //           user: "Operador Admin",
    //           action: "Caso asignado a Soporte Técnico Nivel 2.",
    //           icon: "🧑‍💻",
    //         },
    //         {
    //           date: "2026-03-22 09:15 AM",
    //           user: "Soporte T1",
    //           action: "Se escaló por no respuesta y se pidió revisión BD.",
    //           icon: "⚙️",
    //         },
    //       ],
    //     };
    //   } catch (err) {
    //     this.error = "Error cargando detalle PQRS.";
    //     console.error(err);
    //   } finally {
    //     this.isLoading = false;
    //   }
    // },

    // showListView() {
    //   this.view_create = false;
    //   this.view_details = false;
    //   this.selectedPqrId = "0";
    //   this.pqrsDataDetail = null;
    // },

    // showCreateView() {
    //   this.view_create = true;
    //   this.view_details = false;
    //   this.selectedPqrId = "0";
    // },

    // showDetailsView(id) {
    //   this.selectedPqrId = id;
    //   this.view_create = false;
    //   this.view_details = true;
    //   this.fetchPqrDetails(id);
    // },

    clear_client() {
      this.data_client = {
        id: "",
        name: "",
        cel: "",
        tel: "",
        email: "",
        address: "",
        neighborhood: "",
        town: "",
      };
    },
    clear_pqrs() {
      this.new_pqrs = {
        type: "Petición",
        topic: "",
        citizenName: "",
        citizenId: "",
        email: "",
        description: "",
      };
    },
  },
});
