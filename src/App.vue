<script setup lang="ts">
import Header from './components/Header.vue';
</script>

<template>
  <Header />

  <main>
    <router-view />
  </main>
</template>

<style scoped>
main {
  width: 100%;
  display: flex;
  align-items: center;
  flex-direction: column;
}
</style>