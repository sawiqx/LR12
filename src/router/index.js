import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/Home.vue'
import Api from '@/components/Api.vue'
import Form from '@/components/Form.vue'

const routes = [
    { path: '/', component: Home, name: 'Home' },
    { path: '/api', component: Api, name: 'Api' },
    { path: '/form', component: Form, name: 'Form' }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router