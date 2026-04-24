"use strict";

import App from './App.vue'
import router from './router'
import './assets/css/main.css'
import 'bootstrap'
import 'moment'

import { createPinia } from 'pinia'
import { createApp } from 'vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
