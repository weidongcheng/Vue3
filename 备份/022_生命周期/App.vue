<template>
    <Person v-if="isShow"/>
</template>

<script lang="ts" setup name="App">
    import { onMounted, ref } from 'vue';
    import Person from './components/Person.vue'

    // 数据
    let isShow = ref(true)

    // 挂载完毕
    onMounted(()=>{
        console.log('父----挂载完毕')
    })
</script>

