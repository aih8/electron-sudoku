import { defineStore } from 'pinia'

interface State {
  count: number
  name: string
}

export const useCounterStore = defineStore('counter', {
  // 启用持久化
  persist: true, // 默认为 localStorage 存储整个 state
  // 或自定义配置
  // persist: {
  //   key: 'user-storage', // 存储的键名
  //   storage: sessionStorage, // 使用 sessionStorage
  //   paths: ['count'] // 只持久化 userInfo 字段
  // },
  state: (): State => ({
    count: 0,
    name: 'My Counter'
  }),
  getters: {
    doubleCount: (state: State): number => state.count * 2,
    // Getter可以接收参数，也可以通过`this`访问整个store实例
    doubleCountPlusOne(): number {
      return this.doubleCount + 1
    },
  },
  actions: {
    increment(): void {
      this.count++
    },
    decrement(): void {
      this.count--
    },
    // Actions支持异步操作，适用于API请求[citation:5]
    async incrementAsync() {
      // 模拟异步操作
      const response = await fetch('https://api.example.com/increment')
      // ... 处理响应
      this.count += await response.json()
    }
  }
})
