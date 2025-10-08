<script setup>
import { onMounted, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useDriversStore } from '../stores/drivers'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

// Auth store
const auth = useAuthStore()
const { user } = storeToRefs(auth)
const router = useRouter()

// Drivers store (только для менеджера)
const driversStore = useDriversStore()
// storeToRefs сохраняет реактивность для состояний
const { drivers, loading: driversLoading, error: driversError, driversCount } = storeToRefs(driversStore)

// Методы можно брать напрямую (они не реактивные)
const { fetchDrivers } = driversStore

onMounted(() => {
  fetchDrivers()
})
</script>

<template>
  <!-- Список водителей -->
  <div class="card bg-base-100 shadow-xl">
    <div class="card-body">
      <h2 class="card-title">
        Водители
        <div class="inline-flex items-center gap-1 ml-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd">
            </path>
          </svg>
          {{ driversCount }}
        </div>
      </h2>
      <div v-if="driversLoading" class="text-base-content opacity-70">Загрузка водителей...</div>
      <div v-if="driversError" class="text-error">{{ driversError }}</div>

      <div v-if="!driversLoading && !driversError" class="space-y-3">
        <div v-for="driver in drivers" :key="driver.id" class="p-3 rounded-lg border-2"
          :class="driver.isActive ? 'border-success bg-success bg-opacity-10' : 'border-base-300'">
          <div class="flex justify-between items-start">
            <div>
              <p class="font-semibold">{{ driver.firstname }} {{ driver.lastname }}</p>
              <p class="text-xs opacity-70">{{ driver.driver.phone || 'телефон не указан' }}</p>
            </div>
            <div class="badge" :class="driver.driver.is_active ? 'badge-warning' : 'badge-success'">
              {{ driver.driver.is_active ? 'На заказе' : 'Свободен' }}
            </div>
          </div>
          <div class="mt-2 text-xs">
            <div>Машина: {{ driver.driver.car }}</div>
            <div>Рейтинг: ⭐5/5</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>