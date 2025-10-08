<template>
  <div class="min-h-screen bg-base-100 flex flex-col items-center p-4 lg:p-8">

    <!-- Loader -->
    <div v-if="!user" class="text-base-content text-opacity-70">Загрузка...</div>

    <!-- Content -->
    <div v-else class="w-full max-w-6xl">

      <!-- Manager Dashboard -->
      <div v-if="user.role === 'manager'" class="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <!-- Левая колонка: Статистика и действия -->
        <div class="lg:col-span-2 space-y-6">

          <ApplicationList />
        </div>

        <!-- Правая колонка: Водители и уведомления -->
        <div class="space-y-6">
          <!-- Быстрый доступ -->
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h2 class="card-title">Быстрый доступ</h2>
              <div class="grid grid-cols-2 gap-2">
                <button class="btn btn-outline btn-sm">
                  📋 Все заказы
                </button>
                <button class="btn btn-outline btn-sm">
                  🗂️ Архив
                </button>
                <button class="btn btn-outline btn-sm">
                  📈 Статистика
                </button>
                <button class="btn btn-outline btn-sm">
                  👥 Водители
                </button>
              </div>
            </div>
          </div>

          <DriverList></DriverList>


        </div>
      </div>

      <!-- Other Roles -->
      <div v-else class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <div v-if="user.role === 'driver'" class="bg-base-200 p-4 rounded-lg">
            <h2 class="font-bold mb-2">Водительская панель</h2>
            <ul class="list-disc list-inside text-base-content">
              <li>Список назначенных рейсов</li>
              <li>Маршруты и адреса доставки</li>
              <li>Отметка о выполнении заказов</li>
            </ul>
          </div>
          <div v-else class="bg-base-200 p-4 rounded-lg">
            <h2 class="font-bold mb-2">Общая информация</h2>
            <p class="text-base-content text-opacity-80">Нет специфических прав</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useDriversStore } from '../stores/drivers'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import DriverList from '../components/DriverList.vue'
import ApplicationList from '../components/ApplicationList.vue'

// Auth store
const auth = useAuthStore()
const { user } = storeToRefs(auth)
const router = useRouter()

</script>
<script>
export default {
  name: 'ManagerDashboard',
  data() {
    return {
      user: {
        firstname: 'Иван',
        lastname: 'Петров',
        email: 'manager@cargoflow.ru',
        role: 'manager'
      },
      driversLoading: false,
      driversError: null,
      drivers: [
        {
          id: 1,
          firstname: 'Алексей',
          lastname: 'Сидоров',
          phone: '+7 (912) 345-67-89',
          isActive: true,
          todayOrders: 3,
          rating: 4.8
        },
        {
          id: 2,
          firstname: 'Дмитрий',
          lastname: 'Иванов',
          phone: '+7 (923) 456-78-90',
          isActive: false,
          todayOrders: 2,
          rating: 4.5
        },
        {
          id: 3,
          firstname: 'Сергей',
          lastname: 'Кузнецов',
          phone: '+7 (934) 567-89-01',
          isActive: true,
          todayOrders: 4,
          rating: 4.9
        }
      ],
      activeOrders: [
        {
          id: 24,
          from: 'Москва, ул. Ленина 1',
          to: 'Санкт-Петербург, Невский пр. 100',
          driverName: 'Алексей Сидоров',
          driverInitials: 'АС',
          status: 'В пути',
          statusClass: 'badge-warning',
          estimatedTime: '14:30',
          delay: '+20 мин'
        },
        {
          id: 23,
          from: 'Казань, Кремлевская 35',
          to: 'Москва, Шереметьево',
          driverName: 'Сергей Кузнецов',
          driverInitials: 'СК',
          status: 'Погрузка',
          statusClass: 'badge-info',
          estimatedTime: '12:45',
          delay: 'по графику'
        },
        {
          id: 22,
          from: 'Екатеринбург, ул. Мира 15',
          to: 'Челябинск, пр. Ленина 89',
          driverName: 'Дмитрий Иванов',
          driverInitials: 'ДИ',
          status: 'Проблема',
          statusClass: 'badge-error',
          estimatedTime: '11:20',
          delay: 'Поломка ТС'
        }
      ]
    }
  },
  methods: {
    onLogout() {
      console.log('Logout clicked')
    }
  }
}
</script>
