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
    <div class="container">
        <div class="slider">
            <p>Слайдер</p>
        </div>
        <div v-if="isLoading" class="categories">
            <div v-for="n in 6" class="category skeleton"></div>
        </div>
        <div v-else class="categories">
            <div v-for="category in categories"
            :key="category.id"
            class="category"
            :style="{
                backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, 
                rgba(0, 0, 0, 0.15) 100%), url(/images/${category.img || 'photo.jpg'})`
                }">
                <p>{{ category.name }}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 80%;
    gap: 40px;
}

.slider {
    width: 100%;
    height: 350px;
    background-color: black;
    border-radius: 20px;
    padding: 20px 0;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
    font-size: 32px;  

}

.categories {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    width: 100%;
}

.category {
    flex: 1 1 200px;
    min-width: 0;
    box-sizing: border-box;
    width: 240px;
    height: 160px;
    border-radius: 16px;
    padding: 16px;
    background-size: cover;
    background-position: center;
    color: white;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.category:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.category p {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
}

.skeleton {
    cursor: default;
    background-color: #f0f0f0;
    background-image: linear-gradient(
        180deg,
        transparent 0%,
        #f5f5f5 50%,
        transparent 100%
    );
    background-size: 100% 60%;
    background-repeat: no-repeat;
    animation: shimmer 2.4s infinite ease-in-out;
}

.skeleton:hover {
    transform: none;
    box-shadow: none;
}

@keyframes shimmer {
    0% {
        background-position: 0 -150%;
    }
    60% {
        background-position: 0 250%;
    }
    100% {
        background-position: 0 250%;
    }
}
</style>