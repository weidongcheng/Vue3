<template>
  <div class="person">
   <h2>汽车信息：一辆{{car.brand}}车，价值{{car.price}}万元</h2>
   <button @click="changePrice">修改汽车的价格</button>
   <br/>
    <h2>游戏列表：</h2>
    <ul>
      <li v-for="game in games" :key="game.id">
        {{ game.name }}
      </li>
    </ul>
    <button @click="changeFristGame">修改第一个游戏名字</button>
    <hr/>
    <h2>测试：{{ obj.a.b.c }}</h2>
    <button @click="changeObj">测试</button>
  </div>
</template>


<script lang="ts" setup name="Person">
  import {reactive} from "vue";

  // 数据
  let car = reactive({brand:"奔驰",price:100});
  let games = reactive([
    {id:'asdfasdfsf01',name:'王者荣耀'},
    {id:'asdfasdfsf02',name:'原神'},  
    {id:'asdfasdfsf03',name:'三国志'},  
  ]);

  let obj = reactive({
    a:{
      b:{
        c:666
      }
    }
  })
  
  // 方法
  function changePrice(){
    car.price +=10;
  }

  function changeFristGame(){
    games[0].name = "流星蝴蝶剑";
  }

  function changeObj(){
    obj.a.b.c = 999;
  }
</script>

<style scoped>
.person {
  background-color: skyblue;
  box-shadow: 0 0 10px;
  border-radius: 10px;
  padding: 20px;
}
button {
  margin: 0 5px;
}
li{
  font-size: 20px;
}
</style>
