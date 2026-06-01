<template>
  <div>
    <nav>
      <router-link to="/">Главная</router-link> | 
      <router-link to="/api">API данные</router-link> | 
      <router-link to="/form">Форма</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script setup>
import { useCounterStore } from '@/store/store'
import Form from '@/components/Form.vue'
const store = useCounterStore()
store.informdata()
store.getApidata()
</script>