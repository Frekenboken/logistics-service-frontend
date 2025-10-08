<script setup>
import Navbar from './components/Navbar.vue';
import { storeToRefs } from 'pinia'
import { useDriversStore } from './stores/drivers'

const driversStore = useDriversStore()
const { drivers, loading: driversLoading } = storeToRefs(driversStore)



// Данные уже будут здесь, если они были загружены в ComponentA
</script>

<template>
  <div data-theme="light">
    <Navbar></Navbar>

    <!-- <div>
      <h2>Список водителей (из store):</h2>
      <div v-if="driversLoading">Загрузка...</div>
      <div v-else v-for="driver in drivers" :key="driver.id">
        {{ driver.firstname }}
      </div>
    </div> -->


    <!-- сюда будет подставляться текущая страница -->
    <router-view />
  </div>
</template>
