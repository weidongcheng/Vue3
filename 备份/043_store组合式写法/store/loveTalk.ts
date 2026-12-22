import { defineStore } from "pinia";
import axios from "axios"; // 默认暴露
import { nanoid } from "nanoid";
import { reactive } from "vue";

// 分别暴露出去
/* export const useTalkStore = defineStore("talk", {
  actions: {
    async getATalk() {
      // 发请求:连续解构赋值+重命名
      let {
        data: { content: title },
      } = await axios.get("https://api.uomg.com/api/rand.qinghua?format=json");
      // 把请求回来的字符串，包装成一个对象
      let obj = { id: nanoid(), title };
      this.talkList.unshift(obj);
    },
  },
  // 真正存储数据的地方
  state() {
    return {
      talkList: JSON.parse(localStorage.getItem("talkList") as string) || [],
    };
  },
}); */


export const useTalkStore = defineStore("talk", ()=>{
  // talkList数据相当于state
  const talkList = reactive(
    JSON.parse(localStorage.getItem("talkList") as string) || [],
  );

  // getATalk函数相当于action
  async function getATalk() {
    // 发请求:连续解构赋值+重命名
    let {
      data: { content: title },
    } = await axios.get("https://api.uomg.com/api/rand.qinghua?format=json");
    // 把请求回来的字符串，包装成一个对象
    let obj = { id: nanoid(), title };
    talkList.unshift(obj);
  }
  return {talkList,getATalk}
})