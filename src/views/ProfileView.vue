<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';


const authStore = useAuthStore()
</script>

<template>
<h2>Профиль</h2>
<p>{{ authStore.user }}</p>
</template>

<style scoped>

</style>