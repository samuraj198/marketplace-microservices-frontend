<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { reactive, ref } from 'vue';

const emit = defineEmits(['close', 'switchToAuth'])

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

        emit('close')
    } catch (err: any) {
        errorMessage.value = err.message || 'Не удалось связаться с сервером'
    } finally {
        isLoading.value = false
    }
}
</script>

<template>
    <div class="modal-overlay" @click.self="emit('close')">
        <div class="modal-window">
            <div class="modal-header">
                <h2>Регистрация</h2>
                <button type="button" class="close-btn" @click="emit('close')">&times;</button>
            </div>
            <form @submit.prevent="handleSubmit" class="modal-form">
                <div class="form-field">
                    <label for="name">Имя</label>
                    <input id="name" v-model.trim="form.name" type="text" required>
                </div>
                <div class="form-field">
                    <label for="email">Почта</label>
                    <input id="email" v-model.trim="form.email" type="email" required>
                </div>
                <div class="form-field">
                    <label for="password">Пароль</label>
                    <input id="password" v-model.trim="form.password" type="password" required>
                </div>
                <div class="form-field">
                    <label for="password_confirmation">Повторите пароль</label>
                    <input id="password_confirmation" v-model.trim="form.password_confirmation" type="password"
                        required>
                </div>
                <Button :disabled="isLoading" type="submit">
                    {{ isLoading ? 'Регистрация...' : 'Зарегистрироваться' }}
                </Button>
                <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
            </form>
            <p class="q">Уже есть аккаунт? <a href="#" @click.prevent="emit('switchToAuth')">Вход</a></p>
        </div>
    </div>
</template>

<style scoped>
.modal-overlay {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: start;
    justify-content: center;
    z-index: 9999;
}

.modal-window {
    position: relative;
    margin-top: 60px;
    padding: 30px 35px;
    width: 100%;
    max-width: 360px;
    box-sizing: border-box;
    background-color: white;
    border-radius: 14px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
}

.close-btn {
    position: absolute;
    top: 12px;
    right: 16px;
    font-size: 24px;
    border: none;
    background: none;
    color: #777;
    cursor: pointer;
    transition: color 0.3s ease-out;
}

.close-btn:hover {
    color: #000;
}

.modal-form {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.form-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 14px;
}

.form-field input {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.3s;
}

.form-field input:focus {
    border-color: #091D9E;
}

.modal-form button {
    width: 100%;
    margin-top: 8px;
    background-color: #091D9E;
    color: white;
    border: none;
    padding: 12px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
}

.modal-form button:hover {
    background-color: #061473;
}

.modal-form button:disabled {
    background-color: #8a94d6;
    cursor: not-allowed;
}

.error {
    color: #d93025;
    font-size: 14px;
    text-align: center;
    margin: 0;
}

.q a {
    color: #091D9E;
}

.q a:hover {
    color: #061473;
    text-decoration: underline;
    text-underline-offset: 2px;
}
</style>