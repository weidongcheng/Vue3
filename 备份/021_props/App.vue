<template>
    <!-- 务必看懂下面这一行代码 -->
    <!-- <h2 a="1+1" :b="1+1" c="x" :d="x" ref="qwe">测试</h2> -->
    <Person/>
</template>

<script lang="ts" setup name="App">
    import Person from './components/Person.vue'
    import {reactive} from 'vue'
    import {type Persons} from '@/types'

    let personList = reactive<Persons>([
        {id:'waawfawe01',name:'张三',age:18},
        {id:'waawfawe02',name:'李四',age:20},
        {id:'waawfawe03',name:'王五',age:22},
    ])

</script>

