<template>
    <a-input-password :value="record.password" v-model:visible="record.visible" :status="status"
        placeholder="input password" @input="e => {
            if (e.target.value.length <= 10) {
                record.password = e.target.value
                status = ''
            } else {
                status = 'error'
            }
        }" />
</template>

<script setup lang="ts">
const { record } = defineProps<{
    record?: { key: number; login: string; password: string; type: string; labelsText: string; visible: boolean }
}>()
import { ref, watch } from 'vue';
const status = ref<string>('');

watch(
    () => record.password,
    (newVal) => {
        status.value = newVal.length <= 10 ? '' : 'error'
    }
)

</script>