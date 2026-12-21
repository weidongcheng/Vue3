import { defineStore } from "pinia";
// 分别暴露出去
export const useTalkStore = defineStore('talk', {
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