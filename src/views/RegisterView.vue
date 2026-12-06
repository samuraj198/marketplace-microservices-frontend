<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';


const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
    name: '',
    email: '',
    password: '',
    password_confirmation: ''
})

const isLoading = ref(false)
const errorMessage = ref('')

const handleSubmit = async () => {
    isLoading.value = true
    errorMessage.value = ''

    try {
        const response = await fetch('http://localhost:8080/api/profile/register', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(form)
        })

        const responseData = await response.json()

        if (!response.ok) {
            throw new Error(responseData.message || 'Ошибка при регистрации')
        }

        if (responseData.data?.token) {
            authStore.setAuth(responseData.data.token, responseData.data.user)
        }

        router.push('/')
    } catch (err: any) {
        errorMessage.value = err.message || 'Не удалось связаться с сервером'
    } finally {
        isLoading.value = false
    }
}
</script>

<template>
<h2>Регистрация</h2>
<form @submit.prevent="handleSubmit">
    <div class="">
        <label for="name">Имя</label>
        <input id="name" v-model.trim="form.name" type="text" required>
    </div>
    <div class="">
        <label for="email">Почта</label>
        <input id="email" v-model.trim="form.email" type="email" required>
    </div>
    <div class="">
        <label for="password">Пароль</label>
        <input id="password" v-model.trim="form.password" type="password" required>
    </div>
    <div class="">
        <label for="password_confirmation">Повторите пароль</label>
        <input id="password_confirmation" v-model.trim="form.password_confirmation" type="password" required>
    </div>
    <button type="submit" :disabled="isLoading">Зарегистрироваться</button>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
</form>
</template>

<style scoped>
.error {
    color: red;
}
</style>