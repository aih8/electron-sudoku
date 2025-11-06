import './styles/main.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate' // pinia持久化插件
import App from '@renderer/views/App.vue'
import router from '@renderer/router' // 导入路由实例

const pinia = createPinia() // 创建Pinia实例
pinia.use(piniaPluginPersistedstate) // 使用pinia持久化插件
const app = createApp(App)

app.use(pinia) // 使用Pinia实例
app.use(router) // 使用路由实例
app.mount('#app')
