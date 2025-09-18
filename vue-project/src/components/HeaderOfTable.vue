<script setup lang="ts">

import { ref } from 'vue';

import { useUsersStore } from '@/stores/users';
const userStore = useUsersStore();
const addUser = ref(userStore.addUser);

</script>

<template>
    <a-flex gap="middle" align="center">
    <p>Учетные записи</p>
    <a-button @click="addUser">+</a-button>
    </a-flex>
</template>
