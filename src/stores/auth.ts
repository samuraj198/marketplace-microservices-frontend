import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useAuthStore = defineStore('auth', () => {
    const token = ref<string | null>(localStorage.getItem('token'))
    const user = ref<any>(JSON.parse(localStorage.getItem('user') || 'null'))

    const isAuthenticated = computed(() => Boolean(token.value))

    function setAuth(newToken: string, newUser: any) {
        token.value = newToken
        user.value = newUser

        localStorage.setItem('token', newToken)
        localStorage.setItem('user', JSON.stringify(newUser))
    }

    async function logout() {
        if (token.value) {
            try {
                await fetch('http://localhost:8080/api/profile/logout', {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${token.value}`
                    }
                })
            } catch (e) {
                console.error('Ошибка при выходе из аккаунта на сервере: ', e)
            }
        }

        token.value = null
        user.value = null

        localStorage.removeItem('token')
        localStorage.removeItem('user')
    }

    return {
        token,
        user,
        isAuthenticated,
        setAuth,
        logout
    }
})