<template>
    <a-table :columns="columns" :data-source="users" @resizeColumn="handleResizeColumn">
        <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'labels'">
                <a-input v-model:value="record.labelsText" @blur="e => updateLabels(record.key, e.target.value)" />
            </template>
            <template v-else-if="column.key === 'password'">
                <!-- <a-input-password v-model:value="record.password" v-model:visible="record.visible" placeholder="input password" /> -->
                <PasswordInput :record="record" />
            </template>
            <template v-else-if="column.key === 'type'">
                <a-select ref="select" v-model:value="record.type" style="width: 120px"
                    @change="type => handleTypeChange(record, type)">
                    <a-select-option value="LDAP">LDAP</a-select-option>
                    <a-select-option value="local">Локальная</a-select-option>
                </a-select>
            </template>
            <template v-else-if="column.key === 'login'">
                <LoginInput :record="record" />
                <!-- <a-input :value="record.login"   @input="e => {
            if (e.target.value.length <= 100) {
                record.login = e.target.value
            } else {

            }
        }" :status="false ? null : 'error'" placeholder="Login" /> -->
            </template>
            <template v-else-if="column.key === 'action'">
                <a>

                    <DeleteOutlined @click="userStore.removeUserByKey(record.key)" />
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


import { storeToRefs } from 'pinia';
import { useUsersStore } from '@/stores/users';
const userStore = useUsersStore();
const { users } = storeToRefs(userStore);


import { onMounted, watch } from 'vue';
import LoginInput from './LoginInput.vue';
import PasswordInput from './PasswordInput.vue';
watch(users, (newUsers) => {
    newUsers.forEach(record => {
        record.labelsText = record.labels.map(l => l.text).join(';');
        record.visible = record.type === 'local';
        console.log('record', record);
    });
}, { immediate: true, deep: true });

function handleTypeChange(record, type) {
    record.type = type;
    if (type === 'LDAP') {
        record.password = null;
        // record.visible = false;
    }
    else {
        // record.visible = true;
        if (record.password === null) record.password = '';
    }
}

// function updateLabels(record) {
//     console.log('updateLabels', record);
//   record.labels = record.labelsText
//     .split(';')
//     .map(t => ({ text: t.trim() }))
//     .filter(i => i.text.length > 0);
// }

// import { updateUserLabels } from '@/stores/users';

function updateLabels(key, record) {
    console.log('updateLabels', record);
    const newLabels = record
        .split(';')
        .map(t => ({ text: t.trim() }))
        .filter(i => i.text.length > 0);

    // Найти пользователя по id и обновить через стор
    userStore.updateUserLabels(key, newLabels);
}

const columns = ref<TableColumnsType>([
    {
        dataIndex: 'labels',
        title: 'Метки',
        key: 'labels',
    },
    {
        title: 'Тип записи',
        dataIndex: 'type',
        key: 'type',
    },
    {
        title: 'Логин',
        dataIndex: 'login',
        key: 'login',
    },
    {
        title: 'Пароль',
        key: 'password',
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
