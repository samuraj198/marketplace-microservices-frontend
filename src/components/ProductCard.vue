<script setup lang="ts">
import Button from './Button.vue';

defineProps<{
    product: {
        id: number
        name: string
        price: number
        img: string | null

    }
}>()
</script>

<template>
    <div class="productCard">
        <div class="image">
            <img
                :src="product.img ? `/images/${product.img}` : '/images/photo.jpg'"
                :alt="product.name">
        </div>
        <div class="cardContent">
            <p class="price">{{ Number(product.price).toLocaleString('ru-RU') }} ₽</p>
            <h3 class="title" :title="product.name">{{ product.name }}</h3>
            <Button class="cartBtn" >В корзину</Button>
        </div>
    </div>
</template>

<style scoped>
.productCard {
    flex: 1 1 200px;
    min-width: 0;
    box-sizing: border-box;
    border-radius: 16px;
    border: 1px solid #e5e7eb;
    background: #fff;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    transition: box-shadow 0.25s ease, border-color 0.25s ease;
}

.productCard:hover {
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
    border-color: #d1d5db;
}

.image {
    width: 100%;
    aspect-ratio: 1 / 1;
    background-color: #f4f5f7;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.35s ease;
}

.productCard:hover .image img {
    transform: scale(1.04);
}

.cardContent {
    padding: 14px 16px 16px;
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 8px;
}

.price {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    color: #111827;
    letter-spacing: -0.3px;
}

.title {
    margin: 0;
    font-size: 14px;
    font-weight: 400;
    color: #4b5563;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 39px;
}

.cartBtn {
    margin-top: auto;
    width: 100%;
}
</style>