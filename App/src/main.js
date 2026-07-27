import { createApp } from 'vue'
import './style.css'
// import Employee from './components/Employee.vue/index.js'
// import ProductCard from './components/ProductCard.vue'
import App from './App.vue';
import router from './router'


createApp(App).use(router).mount('#app')
