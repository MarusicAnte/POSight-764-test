import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/main.css'

// === PrimeVue ===
import PrimeVue from 'primevue/config'

// === FormKit ===
import { plugin as FormKitPlugin, defaultConfig } from '@formkit/vue'
import '@formkit/themes/genesis' // samo stilovi, bez generateClasses

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(PrimeVue)
app.use(FormKitPlugin, defaultConfig()) // bez dodatnih argumenata

app.mount('#app')
