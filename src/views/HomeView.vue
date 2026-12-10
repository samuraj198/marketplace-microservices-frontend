<script setup lang="ts">
import Button from '@/components/Button.vue';
import DefaultBlueButton from '@/components/Button.vue';
import ProductCard from '@/components/ProductCard.vue';
import { onMounted, ref } from 'vue';


const categories = ref<any[]>([])
const products = ref<any[]>([])
const isLoadingCategories = ref(false)
const isLoadingProducts = ref(false)
const errorMessageForCategories = ref('')
const errorMessageForProducts = ref('')

async function getPopularCategories(limit: number = 6, retries: number = 2) {
    isLoadingCategories.value = true
    errorMessageForCategories.value = ''

    try {
        const response = await fetch(`http://localhost:8080/api/catalog/categories/popular?limit=${limit}`, {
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
        isLoadingCategories.value = false
    } catch (err: any) {
        if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, 1500))
            return getPopularCategories(limit, retries - 1)
        }

        errorMessageForCategories.value = err.message || 'Ошибка при загрузке категорий'
        isLoadingCategories.value = false
    }
}

async function getNewestProducts(limit: number = 6, retries: number = 2) {
    isLoadingProducts.value = true
    errorMessageForProducts.value = ''

    try {
        const response = await fetch(`http://localhost:8080/api/catalog/products/newest?limit=${limit}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        })

        const responseData = await response.json()

        if (!response.ok) {
            throw new Error(responseData.message || 'Не удалось получить новые товары')
        }

        products.value = responseData.data || responseData
        isLoadingProducts.value = false
    } catch (err: any) {
        if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, 1500))
            return getNewestProducts(limit, retries - 1)
        }

        errorMessageForProducts.value = err.message || 'Ошибка при загрузке товаров'
        isLoadingProducts.value = false
    }
}

onMounted(() => {
    getPopularCategories()
    getNewestProducts()
})
</script>

<template>
    <div class="container">
        <div class="slider">
            <p>Слайдер</p>
        </div>
        <div v-if="isLoadingCategories" class="categories">
            <div v-for="n in 6" :key="n" class="category skeleton"></div>
        </div>
        <div v-else class="categories">
            <RouterLink 
            v-for="category in categories"
            :key="category.id"
            :to="{ path: '/catalog', query: { category_id: category.id } }"
            class="category"
            :style="{
                backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, 
                rgba(0, 0, 0, 0.15) 100%), url(/images/${category.img || 'photo.jpg'})`
                }">
                <p>{{ category.name }}</p>
            </RouterLink>
            <div v-if="errorMessageForCategories" class="messageError">
                <p class="error">Произошла непредвиденная ошибка. Попробуйте еще раз</p>
                <DefaultBlueButton @click="getPopularCategories()">Повторить</DefaultBlueButton>
            </div>
        </div>
        <h2>Новые товары</h2>
        <div v-if="isLoadingProducts" class="products">
            <div v-for="n in 6" :key="n" class="product skeleton"></div>
        </div>
        <div v-else class="products">
            <ProductCard :product="product" v-for="product in products" :key="product.id" />
        </div>
        <div v-if="errorMessageForProducts" class="messageError">
                <p class="error">Произошла непредвиденная ошибка. Попробуйте еще раз</p>
                <DefaultBlueButton @click="getNewestProducts()">Повторить</DefaultBlueButton>
            </div>
        
        <Button @click.prevent="$router.push('/catalog')">Перейти в каталог</Button>
    </div>
</template>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 80%;
    gap: 40px;
    margin-bottom: 50px;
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
    text-decoration: none;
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

.messageError {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
    justify-content: center;
    width: 100%;
}

.error {
    color: #d93025;
    font-size: 18px;
    text-align: center;
    margin: 0;
}

.products {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    width: 100%;
}

.product {
    flex: 1 1 200px;
    min-width: 0;
    box-sizing: border-box;
    border-radius: 16px;
    border: 1px solid #e5e7eb;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    transition: box-shadow 0.25s ease, border-color 0.25s ease;
}

.product.skeleton {
    height: 370px;
    border: none;
}
</style>