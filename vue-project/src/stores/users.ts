import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})


// export const useUsersStore = defineStore('users', () => {
//   const users = ref([
//     {
//       key: '0',
//       labels: [{text: ''}],
//       type: '',
//       login: '',
//       password: '',
//     }
//   ])
//   // const doubleCount = computed(() => count.value * 2)
//   const addUser = computed(() => {
//     const newKey = users.value.length ? (parseInt(users.value[users.value.length - 1].key) + 1).toString() : '0';
//     users.value.push({
//       key: newKey,
//       labels: [{text: '1'},{text: '2'},{text: '3'}],
//       type: '',
//       login: '',
//       password: '',
//     });
//     return users.value;
//   })
//   // function increment() {
//   //   count.value++
//   // }
//   const removeUserByKey = (key: string) => {
//     delete users.value[key];
//   }

//   return { users, addUser, removeUserByKey }
//   // return { count, doubleCount, increment }
// })

export const useUsersStore = defineStore('users', () => {
  // const users = ref([
  //   {
  //     key: '0',
  //     labels: [{ text: '15' },{ text: '15' }],
  //     type: false,
  //     login: '',
  //     password: '',
  //   }
  // ]);
    const STORAGE_KEY = 'users_data';

  // Загрузка из localStorage
  const loadUsers = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        return [];
      }
    }
    return [
      {
        key: '0',
        labels: [],
        type: 'local',
        login: '',
        password: '',
      }
    ];
  };

  const users = ref(loadUsers());

  // Сохранять в localStorage при изменении
  watch(users, (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
  }, { deep: true });


  const addUser = () => {
    const last = users.value[users.value.length - 1];
    const newKey = last ? (parseInt(last.key) + 1).toString() : '0';

    users.value.push({
      key: newKey,
      labels: [{ text: '1' }, { text: '2' }, { text: '3' }],
      type: 'LDAP',
      login: '',
      password: '',
    });
  };

  const removeUserByKey = (key: string) => {
    const index = users.value.findIndex(user => user.key === key);
    if (index !== -1) users.value.splice(index, 1);
  };

  const updateUserLabels = (key: string, newLabels: Array<{ text: string }>) => {
    const user = users.value.find(user => user.key === key);
    console.log('user found', users.value, key);
    if (user) {
      console.log('updateUserLabels in store', key, newLabels);
      user.labels = newLabels;
    }
  };
  
  return { users, addUser, updateUserLabels, removeUserByKey };
});

