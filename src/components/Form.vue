<template>
  <div>
    <h1>Отправить данные</h1>
    <div>
      <label>Имя</label>
      <input type="text" v-model="store.firstname" placeholder="Введите имя" />
    </div>
    <div>
      <label>Фамилия</label>
      <input type="text" v-model="store.secondname" placeholder="Введите фамилию" />
    </div>
    <button @click="store.sendmessage()">Отправить</button>
  </div>
</template>

<script setup>
import { useCounterStore } from '@/store/store'
const store = useCounterStore()
</script>