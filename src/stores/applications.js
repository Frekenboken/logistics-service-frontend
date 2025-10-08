import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { applicationsAPI } from '../api/applications'
import { useDriversStore } from './drivers'

export const useApplicationsStore = defineStore('applications', () => {
  const applications = ref([])
  const loading = ref(false)
  const error = ref(null)
  const creating = ref(false)

  // Геттеры
  const applicationsCount = computed(() => applications.value.length)
  const hasApplications = computed(() => applications.value.length > 0)
  const errorMessage = computed(() => error.value)

  // Статистика по статусам
  const statusStats = computed(() => {
    const stats = {
      new: 0,
      confirmed: 0,
      progress: 0,
      completed: 0,
      total: applications.value.length
    }

    applications.value.forEach(app => {
      if (stats[app.status] !== undefined) {
        stats[app.status]++
      }
    })

    return stats
  })

  // Геттеры для конкретных статусов
  const newApplicationsCount = computed(() => statusStats.value.new)
  const confirmedApplicationsCount = computed(() => statusStats.value.confirmed)
  const progressApplicationsCount = computed(() => statusStats.value.progress)
  const completedApplicationsCount = computed(() => statusStats.value.completed)

  const applicationsWithDrivers = computed(() => {
    const driversStore = useDriversStore()

    // Сортируем по ID в обратном порядке
    const sortedApplications = [...applications.value].sort((a, b) => b.id - a.id)

    return sortedApplications.map(application => {
      const driver = driversStore.getDriverById(application.driver_id)
      return {
        ...application,
        driver: driver || {
          firstname: 'Неизвестно',
          lastname: '',
          driver: { phone: '' }
        }
      }
    })
  })

  // Активные заявки (уже будут отсортированы)
  const activeApplications = computed(() => {
    return applicationsWithDrivers.value.filter(app => app.status !== 'completed')
  })

  const fetchApplications = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await applicationsAPI.getApplications()
      applications.value = response.data
    } catch (err) {
      console.error('applications fetch error:', err)
      error.value = err.response?.data?.detail || 'Ошибка при загрузке заявок'
    } finally {
      loading.value = false
    }
  }

  // Функция создания новой заявки
  const createApplication = async (applicationData) => {
    creating.value = true
    error.value = null
    try {
      const response = await applicationsAPI.createApplication(applicationData)

      // Добавляем новую заявку в начало списка
      applications.value.unshift({
        ...response.data,
        status: 'new',
        estimatedTime: '--:--',
        delay: 'нет'
      })

      return response.data
    } catch (err) {
      console.error('create application error:', err)
      error.value = err.response?.data?.detail || 'Ошибка при создании заявки'
      throw err
    } finally {
      creating.value = false
    }
  }

  return {
    applications,
    loading,
    error,
    creating,
    applicationsCount,
    hasApplications,
    errorMessage,
    statusStats,
    newApplicationsCount,
    confirmedApplicationsCount,
    progressApplicationsCount,
    completedApplicationsCount,
    applicationsWithDrivers,
    activeApplications,
    fetchApplications,
    createApplication,
  }
})