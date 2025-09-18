import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})


export const useUsersStore = defineStore('users', () => {
  const users = ref([
    {
      key: '0',
      labels: [{text: ''}],
      type: '',
      login: '',
      password: '',
    }
  ])
  // const doubleCount = computed(() => count.value * 2)
  const addUser = computed(() => {
    const newKey = users.value.length ? (parseInt(users.value[users.value.length - 1].key) + 1).toString() : '0';
    users.value.push({
      key: newKey,
      labels: [{text: ''}],
      type: '',
      login: '',
      password: '',
    });
    return users.value;
  })
  // function increment() {
  //   count.value++
  // }
  const removeUserByKey = (key: string) => {
    delete users.value[key];
  }

  return { users, addUser, removeUserByKey }
  // return { count, doubleCount, increment }
})
