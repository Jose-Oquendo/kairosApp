import { ref } from "vue";
import moment from "moment";
import { defineStore } from "pinia";

// import { getCookie } from "../../../libs/bl/js/helpers/cookie.js";
import { appname, baseUrl } from "../config.js";
const hoy = moment().format("YYYY-MM-DD");

export const useMainStore = defineStore("counter", () => {
  const app = ref(appname);
  const session = ref(false);
  const user = ref({});
  const load = ref(false);
  const mensaje = ref("");
  const campos = ref(false);
  const contract = ref(true);
  const suc = ref("");
  const range = ref({ dsd: hoy, hst: hoy });
  const dias = ref(0);
  const flag = ref({
    admin: false,
    bod: false,
    tran: false,
    lid: false,
    inf: false,
    camb: false,
    ges: false,
    serv: false,
  });

  function setLoad() {
    load.value = !load.value;
  }

  function setSession(state, data) {
    state.session = data.est == "OK";
    state.user = {
      ced: data.ced,
      suc: data.mat,
    };
  }

  function setMessage(state, { user, est }) {
    state.mensaje = "";
    state.campos = false;
    state.campos = user.usr == "" || user.pass == "";

    if (!state.campos) {
      if (est == "PERMISOS" || est == "NO") {
        state.mensaje = "* Usuario y/o contraseña incorrectas";
      } else if (est == "NOE") {
        state.mensaje = "* Usuario no autorizado";
      } else if (est == "DES") {
        state.mensaje = "* Usuario desactivado";
      }
    } else {
      state.mensaje = "* Faltan campos por llenar";
    }
    if (state.user.suc == "") {
      state.mensaje = "* El equipo no está matriculado";
    }
  }

  async function login() {
    setLoad();
    const data = {
      app: app,
      mat: getCookie("sucappbl"),
      ...user,
    };

    let req = await fetch(`${baseUrl}appoq/libs/bl/php/login.php`, {
      method: "POST",
      mode: "cors",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    req = await req.json();

    setSession(req);
    setMessage({ user, est: req.est });
    setLoad();
  }

  const getCookie = (name) => {
    const cookies = document.cookie;
    const parts = cookies.split(";");
    let obj = {};
    for (let i in parts) {
      let aux = "";
      aux = parts[i].trim().split("=");
      obj[aux[0]] = aux[1];
    }
    return obj[name] ? obj[name] : "";
  };

  return {
    app,
    session,
    user,
    load,
    mensaje,
    campos,
    contract,
    suc,
    range,
    dias,
    flag,
    login,
    setMessage,
    setSession,
    setLoad,
  };
});
