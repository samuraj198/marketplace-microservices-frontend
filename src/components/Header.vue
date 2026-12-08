<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { ref } from 'vue';
import RegisterModal from './RegisterModal.vue';
import AuthModal from './AuthModal.vue';
import DefaultBlueButton from './Button.vue';

const authStore = useAuthStore()
const isRegisterOpen = ref(false)
const isAuthOpen = ref(false)
</script>

<template>
    <div class="container">
        <div class="header">
            <h1><RouterLink to="/">Marketplace</RouterLink></h1>

            <form action="" class="search">
                <input type="text" name="name" id="name" placeholder="Поиск">
            </form>

            <ul v-if="authStore.isAuthenticated" class="buttons">
                <!-- <li><a href="#">Каталог</a></li> -->
                <li>
                    <a href="#">Корзина</a>
                </li>
                <li>
                    <RouterLink to="/profile">Профиль</RouterLink>
                </li>
                <li>
                    <DefaultBlueButton variant="danger" @click="authStore.logout(); $router.push('/')">Выход</DefaultBlueButton>
                </li>
            </ul>
            <ul v-else class="buttons">
                <li>
                    <DefaultBlueButton @click="isRegisterOpen = true">Регистрация</DefaultBlueButton>
                </li>
                <li>
                    <DefaultBlueButton @click="isAuthOpen = true" variant="outline">Вход</DefaultBlueButton>
                </li>
            </ul>
        </div>
    </div>

    <RegisterModal v-if="isRegisterOpen" @close="isRegisterOpen = false"
        @switchToAuth="isRegisterOpen = false; isAuthOpen = true" />
    <AuthModal v-if="isAuthOpen" @close="isAuthOpen = false" 
        @switchToRegister="isAuthOpen = false; isRegisterOpen = true" />
</template>

<style scoped>
.container {
    width: 100%;
    border-bottom: 2px solid black;
    margin-bottom: 30px;
}

.header {
    padding: 25px 0;
    width: 95%;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-around;
}

.header h1 {
    margin: 0;
    line-height: 1;
}

.header h1 a {
    text-decoration: none;
    color: inherit;
}

.buttons {
    display: flex;
    align-items: center;
    gap: 16px;
    margin: 0;
    padding: 0;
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
    height: 36px;
    padding: 5px 10px;
    padding-left: 5%;
    border-radius: 10px;
    border: 0px;
    background: #e2e2e2;
    color: #777777;
    font-weight: 600;
    box-sizing: border-box;
}
</style>