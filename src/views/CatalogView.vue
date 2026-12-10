<script setup lang="ts">
import ProductCard from '@/components/ProductCard.vue';
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';

const isLoading = ref(false)
const errorMessage = ref('')

const products = ref<any[]>([])
const route = useRoute()

async function getAllProducts(retries: number = 2) {
    isLoading.value = true
    errorMessage.value = ''

    try {
        let link = 'http://localhost:8080/api/catalog/products'
        if (route.query.category_id) {
            link += `?category_id=${route.query.category_id}`
        }
        const response = await fetch(link, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        })

        const responseData = await response.json()

        if (!response.ok) {
            throw new Error(responseData.message || 'Не удалось получить товары')
        }

        products.value = responseData.data || responseData
        isLoading.value = false
    } catch (err: any) {
        if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, 1500))
            return getAllProducts(retries - 1)
        }

        errorMessage.value = err.message || 'Ошибка при загрузке товаров'
        isLoading.value = false
    }
}

watch(
    () => route.query.category_id,
    () => getAllProducts(),
    {
        immediate: true
    }
)
</script>

<template>
    <h2>Каталог</h2>
    <div class="container">
        <div class="filters">

        </div>
        <div class="products">
            <ProductCard :product="product" v-for="product in products" :key="product.id" />
        </div>
    </div>
</template>

<style scoped>
h2 {
    margin-bottom: 30px;
}

.container {
    display: flex;
    gap: 20px;
    width: 90%;
    align-items: start;
}

.filters {
    background-color: black;
    width: 300px;
    min-height: 600px;
    flex-shrink: 0;
    border-radius: 16px;
    box-sizing: border-box;
    position: sticky;
    top: 20px;
}

.products {
    flex: 1;
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}
</style>