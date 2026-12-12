import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { initTheme } from './composables.js'

initTheme()
createApp(App).mount('#app')
