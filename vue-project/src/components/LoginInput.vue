<template>
    <a-input :value="record.login" @input="e => {
        if (e.target.value.length <= 10) {
            record.login = e.target.value
            status = ''
        } else {
            status = 'error'
        }
    }" :status="status" placeholder="Login" />
</template>

<script setup lang="ts">
const { record } = defineProps<{
    record?: { key: number; login: string; password: string; type: string; labelsText: string; visible: boolean }
}>()
import { ref, watch } from 'vue';
const status = ref<string>('');

watch(
    () => record.login,
    (newVal) => {
        status.value = newVal.length <= 10 ? '' : 'error'
    }
)

</script>