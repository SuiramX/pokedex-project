import { createApp } from 'vue'
import { createPinia } from 'pinia' // Import
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(createPinia()) // Activation
app.use(router)
app.mount('#app')