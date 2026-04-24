import { ref } from 'vue'
import moment from 'moment';
import { defineStore } from 'pinia'

// import { getCookie } from "../../libs/bl/js/helpers/cookie.js";
// import { baseUrl } from "../config.js";
const hoy = moment().format("YYYY-MM-DD");
const ago = moment().subtract(1, 'month').format("YYYY-MM-DD"); 

export const useHomeStore = defineStore('home', () => {
    const data = ref([])
    const message = ref({
        state: false,
        text: "",
        alert: "",
    })
    const filters = {
        dsd: ago,
        hst: hoy,
        txt: '',
    }
    const load = ref(false)

    function setdata(item){
        data.value = item
    }

    function setMessage(item) {
        message.value = {
            state: true,
            text: item[0],
            alert: item[1],
        };
        setTimeout(() => {
            message.value = {
                state: false,
                text: "",
                alert: "",
            };
        }, 5000);
    }

    function set_load(){
        load.value = !load.value
    }

    return {
        data, message, filters, load, 
        setdata, set_load, setMessage
    }
})
