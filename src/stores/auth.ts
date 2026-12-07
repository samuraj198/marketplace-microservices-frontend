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
        const currentToken = token.value

        token.value = null
        user.value = null
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        
        if (currentToken) {
            try {
                await fetch('http://localhost:8080/api/profile/logout', {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${currentToken}`
                    }
                })
            } catch (e) {
                console.error('Ошибка при выходе из аккаунта на сервере: ', e)
            }
        }
    }

    return {
        token,
        user,
        isAuthenticated,
        setAuth,
        logout
    }
})