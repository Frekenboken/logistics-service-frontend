import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { driversAPI } from '../api/drivers'

export const useDriversStore = defineStore('drivers', () => {
  const drivers = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Геттеры
  const driversCount = computed(() => drivers.value.length)
  const hasDrivers = computed(() => drivers.value.length > 0)
  const errorMessage = computed(() => error.value)
  // 🔍 Геттер для получения водителя по ID
  const getDriverById = (id) => drivers.value.find(d => d.id === id)

  const fetchDrivers = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await driversAPI.getDrivers()
      drivers.value = response.data
    } catch (err) {
      console.error('Drivers fetch error:', err)
      error.value = err.response?.data?.detail || 'Ошибка при загрузке водителей'
    } finally {
      loading.value = false
    }
  }

  return {
    drivers,
    loading,
    error,
    driversCount,
    hasDrivers,
    errorMessage,
    fetchDrivers,
    getDriverById
  }
})