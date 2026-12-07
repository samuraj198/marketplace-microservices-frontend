import HomeView from "@/views/HomeView.vue"
import ProfileView from "@/views/ProfileView.vue"
import { createRouter, createWebHistory } from "vue-router"

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView
        },
        {
            path: '/profile',
            name: 'profile',
            component: ProfileView
        }
    ]
})

export default router