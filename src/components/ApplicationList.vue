<script setup>
import { onMounted, ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useApplicationsStore } from '../stores/applications'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

const auth = useAuthStore()
const { user } = storeToRefs(auth)
const router = useRouter()

const getStatusTooltip = (status) => {
  const tooltips = {
    new: 'Новая заявка - ожидает подтверждения',
    confirmed: 'Заявка подтверждена - готовится к отправке',
    progress: 'Заявка в работе - груз в пути',
    completed: 'Заявка завершена - груз доставлен'
  }
  return tooltips[status] || 'Статус заявки'
}

const applicationsStore = useApplicationsStore()
const {
  applications,
  loading,
  error,
  applicationsCount,
  statusStats,
  newApplicationsCount,
  progressApplicationsCount,
  completedApplicationsCount,
  applicationsWithDrivers,
  activeApplications
} = storeToRefs(applicationsStore)

const { fetchApplications } = applicationsStore

onMounted(() => {
  fetchApplications()
})

// Окно номера телефона
import PhoneModal from './PhoneModal.vue'
const modalPhoneRef = ref(null)
const selectedDriverName = ref('')
const selectedDriverPhone = ref('')

const openPhoneModal = (driverName, driverPhone) => {
  selectedDriverName.value = driverName
  selectedDriverPhone.value = driverPhone
  modalPhoneRef.value?.open()
}

// Окно создания заявки
import NewApplicationModal from './NewApplicationModal.vue'
const modalNARef = ref(null)
const openNAModal = () => {
  modalNARef.value?.open()
}

// Окно карты
import MapModal from '../components/MapModal.vue'
const modalMapRef = ref(null)
const openMapModal = () => {
  modalMapRef.value?.open()
}
</script>


<template>
  <!-- Статистика -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="stat bg-base-200 rounded-lg p-4">
      <div class="stat-title">Всего заявок</div>
      <div class="stat-value text-2xl">{{ applicationsCount }}</div>
      <div class="stat-desc">+2 за сегодня</div>
    </div>
    <div class="stat bg-base-200 rounded-lg p-4">
      <div class="stat-title">Новые</div>
      <div class="stat-value text-2xl text-blue-600">{{ newApplicationsCount }}</div>
      <div class="stat-desc">ждут подтверждения</div>
    </div>
    <div class="stat bg-base-200 rounded-lg p-4">
      <div class="stat-title">В работе</div>
      <div class="stat-value text-2xl text-yellow-600">{{ progressApplicationsCount }}</div>
      <div class="stat-desc">активные перевозки</div>
    </div>
    <div class="stat bg-base-200 rounded-lg p-4">
      <div class="stat-title">Завершено</div>
      <div class="stat-value text-2xl text-green-600">{{ completedApplicationsCount }}</div>
      <div class="stat-desc">за сегодня</div>
    </div>
  </div>

  <!-- Быстрые действия -->
  <div class="card bg-base-100 shadow-xl">
    <div class="card-body">
      <h2 class="card-title">Быстрые действия</h2>
      <div class="flex flex-wrap gap-3">
        <button @click="openNAModal" class="btn btn-primary btn-sm lg:btn-md">
          📦 Новая заявка
        </button>
        <button @click="openMapModal" class="btn btn-outline btn-sm lg:btn-md">
          🗺️ Показать на карте
        </button>
        <button class="btn btn-outline btn-sm lg:btn-md">
          📊 Отчет за день
        </button>
      </div>
    </div>
  </div>

  <!-- Активные заявки -->
  <div class="card bg-base-100 shadow-xl">
    <div class="card-body">
      <div class="flex justify-between items-center mb-4">
        <h2 class="card-title">Все заявки</h2>
        <!-- <div class="flex gap-2">
          <div class="badge badge-primary">{{ statusStats.new }} новые</div>
          <div class="badge badge-warning">{{ statusStats.progress }} в работе</div>
        </div> -->
      </div>

      <div class="overflow-x-auto">
        <table class="table table-zebra table-xs lg:table-sm compact-table">
          <thead>
            <tr class="bg-base-200">
              <th class="w-16">№</th>
              <th class="min-w-40">Маршрут</th>
              <th class="min-w-32">Водитель</th>
              <th class="w-28">Статус</th>
              <th class="w-24">Отправление</th>
              <th class="w-24">Прибытие</th>
              <th class="w-20">Груз</th>
              <th class="w-16">Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="application in applicationsWithDrivers" :key="application.id" class="hover">
              <!-- Номер -->
              <td class="font-mono text-xs font-bold">#{{ application.id }}</td>

              <!-- Маршрут -->
              <td>
                <div class="flex flex-col gap-0.5">
                  <div class="flex items-center gap-1 text-xs">
                    <span class="text-primary">📦</span>
                    <span class="font-medium truncate max-w-32">{{ application.from_ }}</span>
                  </div>
                  <div class="flex items-center gap-1 text-xs text-gray-600">
                    <span class="text-secondary">🎯</span>
                    <span class="truncate max-w-32">{{ application.to }}</span>
                  </div>
                </div>
              </td>

              <!-- Водитель -->
              <td>
                <div class="flex flex-col">
                  <span class="text-xs font-medium">{{ application.driver.firstname }} {{ application.driver.lastname
                  }}</span>
                  <span class="text-xs text-gray-500">{{ application.driver.driver?.phone || 'нет телефона' }}</span>
                </div>
              </td>

              <!-- Статус -->
              <td>
                <div class="tooltip" :data-tip="getStatusTooltip(application.status)">
                  <div class="badge badge-xs lg:badge-sm font-semibold border-0 text-white text-nowrap" :class="{
                    'badge-info': application.status === 'new',
                    'badge-primary': application.status === 'confirmed',
                    'badge-warning': application.status === 'progress',
                    'badge-success': application.status === 'completed'
                  }">
                    {{
                      application.status === 'new' ? 'Новая' :
                        application.status === 'confirmed' ? 'Подтв.' :
                          application.status === 'progress' ? 'В работе' : 'Готово'
                    }}
                  </div>
                </div>
              </td>

              <!-- Отправление -->
              <td>
                <div class="flex flex-col items-start">
                  <span class="text-xs font-medium">{{ application.estimatedTime || '--:--' }}</span>
                  <span v-if="application.delay && application.delay !== 'нет'"
                    class="text-xs text-error badge badge-error badge-xs">
                    +{{ application.delay }}
                  </span>
                </div>
              </td>

              <!-- Прибытие -->
              <td>
                <div class="flex flex-col items-start">
                  <span class="text-xs font-medium">{{ application.estimatedArrival || '--:--' }}</span>
                  <span v-if="application.arrivalDelay && application.arrivalDelay !== 'нет'"
                    class="text-xs text-warning badge badge-warning badge-xs">
                    +{{ application.arrivalDelay }}
                  </span>
                </div>
              </td>

              <!-- Груз -->
              <td>
                <div class="flex flex-col text-xs">
                  <span class="font-medium text-nowrap">{{ application.weight }} кг</span>
                  <span class="text-gray-500 text-nowrap">{{ application.volume }} м³</span>
                </div>
              </td>

              <!-- Действия -->
              <td>
                <div class="flex gap-1">
                  <button
                    @click="openPhoneModal(application.driver.firstname + ' ' + application.driver.lastname, application.driver.driver?.phone)"
                    class="btn btn-ghost btn-xs p-1 tooltip" data-tip="Позвонить"
                    :disabled="!application.driver.driver?.phone">
                    📞
                  </button>
                  <button class="btn btn-ghost btn-xs p-1 tooltip" data-tip="На карте">
                    🗺️
                  </button>
                  <button class="btn btn-ghost btn-xs p-1 tooltip" data-tip="Подробнее">
                    ℹ️
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <PhoneModal ref="modalPhoneRef" :full-name="selectedDriverName" :phone="selectedDriverPhone" />
  <NewApplicationModal ref="modalNARef" />
  <MapModal ref="modalMapRef" />
</template>