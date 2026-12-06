<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore()
</script>

<template>
    <div class="container">
        <div class="header">
            <h1><RouterLink to="/">Marketplace</RouterLink></h1>

            <form action="" class="search">
                <input type="text" name="name" id="name" placeholder="Поиск">
                <button type="submit"></button>
            </form>

            <ul v-if="authStore.isAuthenticated" class="buttons">
                <!-- <li><a href="#">Каталог</a></li> -->
                <li><a href="#">Корзина</a></li>
                <li><a href="#">Профиль</a></li>
            </ul>
            <ul v-else class="buttons">
                <li><RouterLink to="/register">Регистрация</RouterLink></li>
                <li><RouterLink to="/auth">Вход</RouterLink></li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
.container {
    width: 100%;
    border-bottom: 2px solid black;
    margin: 30px 0;
}

.header {
    padding: 25px 0;
    width: 95%;
    display: flex;
    align-items: center;
    justify-content: space-around;
}

.header h1 a {
    text-decoration: none;
    color: inherit;
}

.buttons {
    display: flex;
    align-items: center;
    gap: 10%;
    list-style-type: none;
}

.buttons li a {
    text-decoration: none;
    color: inherit;
}

.search {
    width: 50%;
}

.search input {
    width: 100%;
    height: 30px;
    padding: 5px 10px;
    padding-left: 5%;
    border-radius: 10px;
    border: 0px;
    background: #e2e2e2;
    color: #777777;
    font-weight: 600;
}
</style>