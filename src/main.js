import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useShelterStore, subscribeToCollection } from './stores/collection'
import './assets/scss/style.scss'

const app = createApp(App)
app.use(createPinia())
app.use(router)
subscribeToCollection(useShelterStore())
app.mount('#app')
