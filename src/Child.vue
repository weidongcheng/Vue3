<template>
  <div class="child">
    <h2>我是Child组件 {{ x }}</h2>
    <h3>当前求和为：{{ sum }}</h3>
    <h4 v-beauty="sum">好开心</h4>
  </div>
</template>

<script lang="ts" setup name="Child">
  import { ref } from "vue";
  // import axios from 'axios';


  // 数据
  let sum = ref(0);
  // let xxx = await axios.get('https://api.uomg.com/')
  // console.log()
</script>

<style scoped>
.child {
  background-color: skyblue;
  border-radius: 10px;
  box-shadow: 0 0 10px;
  padding: 10px;
}
</style>
