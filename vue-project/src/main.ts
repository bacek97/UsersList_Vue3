import './assets/main.css'

import { createApp } from 'vue'
import Antd from 'ant-design-vue';
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())

// app.mount('#app')
app.use(Antd).mount('#app');
