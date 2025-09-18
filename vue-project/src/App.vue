<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
import TableUsers from './components/TableUsers.vue'
import HeaderOfTable from './components/HeaderOfTable.vue';
</script>

<template>
  <header>
    <HeaderOfTable />
  </header>

  <main>
    <!-- <TheWelcome /> -->
     <TableUsers />
     <TableUsers />
  </main>
</template>

