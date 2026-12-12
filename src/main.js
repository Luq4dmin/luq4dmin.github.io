import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { initTheme, vReveal } from './composables.js'

initTheme()

createApp(App).directive('reveal', vReveal).mount('#app')
