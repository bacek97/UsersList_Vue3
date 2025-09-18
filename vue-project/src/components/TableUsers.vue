<template>
  <a-table :columns="columns" :data-source="data" @resizeColumn="handleResizeColumn">
    <template #headerCell="{ column }">
      <template v-if="column.key === 'name'">
        <span>
          <smile-outlined />
          Метки
        </span>
      </template>
    </template>

    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'name'">
        <a>
          {{ record.name }}
        </a>
      </template>
      <template v-else-if="column.key === 'tags'">
        <!-- <span>
          <a-tag
            v-for="tag in record.tags"
            :key="tag"
            :color="tag === 'loser' ? 'volcano' : tag.length > 5 ? 'geekblue' : 'green'"
          >
            {{ tag.toUpperCase() }}
          </a-tag>
        </span> -->
        <a-input-password v-model:value="pass1" placeholder="input password" />
      </template>
      <template v-else-if="column.key === 'age'">
            <a-select
                ref="select"
                v-model:value="user1"
                style="width: 120px"
                >
                <a-select-option value="jack">Jack</a-select-option>
                <a-select-option value="lucy">Lucy</a-select-option>
                <a-select-option value="disabled" disabled>Disabled</a-select-option>
                <a-select-option value="Yiminghe">yiminghe</a-select-option>
            </a-select>
      </template>
      <template v-else-if="column.key === 'address'">
        <!-- <span>
          <a>Invite 一 {{ record.name }}</a>
          <a-divider type="vertical" />
          <a>Delete</a>
          <a-divider type="vertical" />
          <a class="ant-dropdown-link">
            More actions
            <down-outlined />
          </a>
        </span> -->
        
         <a-input v-model:value="user1" placeholder="Basic usage" />
      </template>
      <template v-else-if="column.key === 'action'">
        <!-- <span>
          <a>Invite 一 {{ record.name }}</a>
          <a-divider type="vertical" />
          <a>Delete</a>
          <a-divider type="vertical" />
          <a class="ant-dropdown-link">
            More actions
            <down-outlined />
          </a>
        </span> -->
        <a>

            <DeleteOutlined />
        </a>
      </template>
    </template>
  </a-table>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { SmileOutlined, DownOutlined } from '@ant-design/icons-vue';
import type { TableColumnsType } from 'ant-design-vue';
import { DeleteOutlined } from '@ant-design/icons-vue';
import { useUsersStore } from '@/stores/users';

const userStore = useUsersStore();

const user1 = ref<string>('');
const pass1 = ref<string>('');

const data = ref(userStore.users);
//  [
//   {
//     key: '0',
//     labels: [{text: ''}],
//     type: '',
//     login: '',
//     password: '',
//   }
// //   {
// //     key: '1',
// //     name: 'John Brown',
// //     age: 32,
// //     address: 'New York No. 1 Lake Park',
// //     tags: ['nice', 'developer'],
// //   },
// //   {
// //     key: '2',
// //     name: 'Jim Green',
// //     age: 42,
// //     address: 'London No. 1 Lake Park',
// //     tags: ['loser'],
// //   },
// //   {
// //     key: '3',
// //     name: 'Joe Black',
// //     age: 32,
// //     address: 'Sidney No. 1 Lake Park',
// //     tags: ['cool', 'teacher'],
// //   },
// ];

const columns = ref<TableColumnsType>([
  {
    dataIndex: 'labels',
    key: 'labels',
    // resizable: true,
    // width: 150,
  },
  {
    title: 'Тип записи',
    dataIndex: 'type',
    key: 'age',
    // resizable: true,
    // width: 100,
    // minWidth: 100,
    // maxWidth: 200,
  },
  {
    title: 'Логин',
    dataIndex: 'login',
    key: 'address',
  },
  {
    title: 'Пароль',
    key: 'tags',
    dataIndex: 'password',
  },
  {
    // title: '',
    key: 'action',
  },
]);
function handleResizeColumn(w, col) {
  col.width = w;
}
</script>

