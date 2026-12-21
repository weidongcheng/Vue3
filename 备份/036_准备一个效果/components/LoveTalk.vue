<template>
    <div class="talk">
        <button @click="getLoveTalk">获取一句土味情话</button>
        <ul v-for="talk in talkList" :key="talk.id">
            <li>{{ talk.title }}</li>
        </ul>
    </div>
</template>

<script lang="ts" setup name="LoveTalk">
    import axios from 'axios'; // 默认暴露
    import { reactive } from 'vue';
    import {nanoid} from 'nanoid'; // 分别暴露

    // 数据
    let talkList = reactive([
        { id: 'asdawr01', title: '今天你有点怪，哪里怪？怪好看的！' },
        { id: 'asdawr02', title: '草莓、蓝莓、蔓越莓，今天你想我了没？' },
        { id: 'asdawr03', title: '心里给你留了一块地，我的死心塌地' }
    ])

    // 方法
    async function getLoveTalk() {
       // 发请求:连续解构赋值+重命名
       let {data:{content:title}} = await axios.get('https://api.uomg.com/api/rand.qinghua?format=json')
       // 把请求回来的字符串，包装成一个对象
       let obj = {id:nanoid(),title};
       talkList.unshift(obj);
    }
</script>

<style scoped>
.talk {
    background-color: orange;
    padding: 10px;
    border-radius: 10px;
    box-shadow: 0 0 10px;
}
</style>