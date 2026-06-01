<template>
  <div>
    <h1>Пользователи с сервера</h1>
    <ul>
      <li v-for="user in store.fetchdata" :key="user.id">
        {{ user.name }} — {{ user.email }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useCounterStore } from '@/store/store'
const store = useCounterStore()
store.getApidata()
</script>