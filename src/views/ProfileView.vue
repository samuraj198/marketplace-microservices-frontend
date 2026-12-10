<script setup lang="ts">
import Button from '@/components/Button.vue';
import router from '@/router';
import { useAuthStore } from '@/stores/auth';


const authStore = useAuthStore()

if (!authStore.isAuthenticated) {
    router.push('/')
}

const handleLogout = async () => {
    router.push('/')
    authStore.logout()
}
</script>

<template>
    <h2>Профиль</h2>
    <div class="container">
        <div class="profile">

            <div class="avatar">
                {{ authStore.user?.name?.charAt(0).toUpperCase() || 'U' }}
            </div>

            <p class="name">{{ authStore.user?.name }}</p>

            <p class="email">{{ authStore.user?.email }}</p>

            <div class="divider"></div>

            <ul class="menu">
                <li>
                    <RouterLink to="/cart" class="menu-item">
                        Корзина
                    </RouterLink>
                </li>
                <li>
                    <button type="button" class="menu-item">
                        Изменить данные
                    </button>
                </li>
            </ul>

            <Button variant="danger" class="logout-btn" @click="handleLogout">Выход</Button>
        </div>
        <div class="products">

        </div>
    </div>
</template>

<style scoped>
h2 {
    margin: 0 auto 24px;
}

.container {
    display: flex;
    gap: 24px;
    width: 80%;
    margin: 0 auto 50px;
    align-items: flex-start;
}

.profile {
    width: 340px;
    flex-shrink: 0;
    padding: 24px;
    background-color: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
    box-sizing: border-box;
    position: sticky;
    top: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.products {
    flex: 1;
    min-height: 360px;
    padding: 24px;
    background-color: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
    box-sizing: border-box;
}

.menu {
    list-style-type: none;
    padding: 0;
    margin: 0 0 20px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
}

.menu-item {
    display: block;
    width: 100%;
    padding: 10px 14px;
    border-radius: 10px;
    border: none;
    background: transparent;
    text-align: left;
    text-decoration: none;
    font-size: 15px;
    font-weight: 500;
    color: #374151;
    cursor: pointer;
    box-sizing: border-box;
    transition: background-color 0.2s ease, color 0.2s ease;
}

.menu-item:hover {
    background-color: #f3f4f6;
    color: #091D9E;
}

.logout-btn {
    width: 100%;
}

.avatar {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background-color: #eef2ff;
    color: #091D9E;
    font-size: 28px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
}

.name {
    margin: 0 0 4px;
    font-size: 19px;
    font-weight: 700;
    color: #111827;
    text-align: center;
}

.email {
    margin: 0;
    font-size: 14px;
    color: #6b7280;
    text-align: center;
}

.divider {
    width: 100%;
    height: 1px;
    background-color: #e5e7eb;
    margin: 20px 0;
}
</style>