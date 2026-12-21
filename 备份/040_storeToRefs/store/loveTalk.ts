import { defineStore } from "pinia";
import axios from 'axios'; // 默认暴露
import { nanoid } from 'nanoid'; 

// 分别暴露出去
export const useTalkStore = defineStore('talk', {
    actions:{
        async getATalk() {
            // 发请求:连续解构赋值+重命名
            let { data: { content: title } } = await axios.get('https://api.uomg.com/api/rand.qinghua?format=json')
            // 把请求回来的字符串，包装成一个对象
            let obj = { id: nanoid(), title };
            this.talkList.unshift(obj);
        }
    },
    // 真正存储数据的地方
    state() {
        return {
            talkList:[
                { id: 'asdawr01', title: '今天你有点怪，哪里怪？怪好看的！' },
                { id: 'asdawr02', title: '草莓、蓝莓、蔓越莓，今天你想我了没？' },
                { id: 'asdawr03', title: '心里给你留了一块地，我的死心塌地' }
            ]
        }
    }
})