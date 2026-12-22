import {createApp} from 'vue'
import App from './App.vue'
import Hello from './Hello.vue'

// 创建应用
const app = createApp(App)
app.component("Hello", Hello);
app.config.globalProperties.x = 99

// globalProperties解决方案，不建议这么用
declare module "vue" {
  interface ComponentCustomProperties {
    x:number
  }
}

// 自定义指令
app.directive('beauty',(element,{value})=>{
  element.innerText += value
  element.style.color ='green'
  element.style.backgroundColor='yellow'
})

/* setTimeout(()=>{
  app.unmount()
},2000) */
// 挂载应用
app.mount('#app')