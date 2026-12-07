<script setup lang="ts">
import { onMounted, ref } from 'vue';


const categories = ref<any[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

async function getPopularCategories() {
    isLoading.value = true
    errorMessage.value = ''

    try {
        const response = await fetch('http://localhost:8080/api/catalog/categories/popular', {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        })

        const responseData = await response.json()

        if (!response.ok) {
            throw new Error(responseData.message || 'Не удалось получить популярные категории')
        }

        categories.value = responseData.data || responseData
    } catch (err: any) {
        errorMessage.value = err.message || 'Ошибка при загрузке категорий'
    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
    getPopularCategories()
})
</script>

<template>
    <h2>Главная страница</h2>
    
</template>