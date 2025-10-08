<template>
  <div class="min-h-screen bg-base-100 flex flex-col items-center p-4 lg:p-8">
    <!-- Header -->
    <header class="w-full flex justify-between items-center mb-8">
      <div>
        <h1 class="text-2xl lg:text-3xl font-bold text-primary">CargoFlow Admin</h1>
        <p class="text-sm text-base-content opacity-70">Панель управления системой</p>
      </div>
      <div class="flex items-center gap-4">
        <div class="badge badge-success badge-lg">
          🔧 Режим администратора
        </div>
        <button @click="onLogout" class="btn btn-error btn-sm lg:btn-md">
          Выйти
        </button>
      </div>
    </header>

    <!-- Loader -->
    <div v-if="!user" class="text-base-content text-opacity-70">Загрузка...</div>

    <!-- Content -->
    <div v-else class="w-full max-w-7xl">
      <!-- Welcome Card -->
      <div class="card bg-base-100 shadow-xl mb-6">
        <div class="card-body py-4">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-lg">
                Администратор системы, 
                <span class="font-semibold">{{ user.firstname }} {{ user.lastname }}</span>!
              </p>
              <p>Email: <span class="font-mono">{{ user.email }}</span></p>
            </div>
            <div class="text-right">
              <p class="font-mono text-lg">{{ currentTime }}</p>
              <p class="text-sm opacity-70">Обновлено: только что</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Admin Dashboard -->
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        <!-- Левая колонка: Основная статистика и мониторинг -->
        <div class="lg:col-span-3 space-y-6">
          
          <!-- Системная статистика -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="stat bg-base-200 rounded-lg p-4">
              <div class="stat-title">Всего пользователей</div>
              <div class="stat-value text-2xl">47</div>
              <div class="stat-desc">+2 за неделю</div>
            </div>
            <div class="stat bg-base-200 rounded-lg p-4">
              <div class="stat-title">Активные рейсы</div>
              <div class="stat-value text-2xl text-warning">18</div>
              <div class="stat-desc">3 с проблемами</div>
            </div>
            <div class="stat bg-base-200 rounded-lg p-4">
              <div class="stat-title">Загрузка системы</div>
              <div class="stat-value text-2xl text-success">78%</div>
              <div class="stat-desc">Стабильно</div>
            </div>
            <div class="stat bg-base-200 rounded-lg p-4">
              <div class="stat-title">Выполнено за месяц</div>
              <div class="stat-value text-2xl">324</div>
              <div class="stat-desc">+12% к прошлому месяцу</div>
            </div>
          </div>

          <!-- Быстрые действия администратора -->
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h2 class="card-title">Управление системой</h2>
              <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <button class="btn btn-primary btn-sm lg:btn-md">
                  👥 Добавить пользователя
                </button>
                <button class="btn btn-outline btn-sm lg:btn-md">
                  📊 Системная аналитика
                </button>
                <button class="btn btn-outline btn-sm lg:btn-md">
                  ⚙️ Настройки системы
                </button>
                <button class="btn btn-outline btn-sm lg:btn-md">
                  📋 Логи и аудит
                </button>
              </div>
            </div>
          </div>

          <!-- Активные заявки (расширенная версия) -->
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <div class="flex justify-between items-center mb-4">
                <h2 class="card-title">Все активные заявки</h2>
                <div class="flex gap-2">
                  <div class="badge badge-warning">18 в работе</div>
                  <div class="badge badge-error">3 проблемы</div>
                </div>
              </div>
              
              <div class="overflow-x-auto">
                <table class="table table-zebra table-sm lg:table-md">
                  <thead>
                    <tr>
                      <th>№</th>
                      <th>Маршрут</th>
                      <th>Водитель</th>
                      <th>Менеджер</th>
                      <th>Статус</th>
                      <th>Время</th>
                      <th>Система</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="order in allActiveOrders" :key="order.id">
                      <td class="font-mono">#{{ order.id }}</td>
                      <td>
                        <div class="text-xs">
                          <div>📦 {{ order.from }}</div>
                          <div>🎯 {{ order.to }}</div>
                        </div>
                      </td>
                      <td>
                        <div class="flex items-center gap-2">
                          <div class="avatar">
                            <div class="w-6 rounded-full" :class="order.driverStatusClass">
                              {{ order.driverInitials }}
                            </div>
                          </div>
                          {{ order.driverName }}
                        </div>
                      </td>
                      <td>
                        <span class="text-xs">{{ order.managerName }}</span>
                      </td>
                      <td>
                        <div class="badge" :class="order.statusClass">
                          {{ order.status }}
                        </div>
                      </td>
                      <td>
                        <div class="text-xs">
                          <div>{{ order.estimatedTime }}</div>
                          <div class="opacity-70">{{ order.delay }}</div>
                        </div>
                      </td>
                      <td>
                        <div class="flex gap-1">
                          <button class="btn btn-ghost btn-xs" :class="order.gpsWorking ? 'text-success' : 'text-error'">
                            📍
                          </button>
                          <button class="btn btn-ghost btn-xs" :class="order.documentsUploaded ? 'text-success' : 'text-warning'">
                            📄
                          </button>
                          <button class="btn btn-ghost btn-xs">
                            🔧
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Правая колонка: Административные панели -->
        <div class="space-y-6">
          
          <!-- Мониторинг системы -->
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h2 class="card-title">Мониторинг системы</h2>
              <div class="space-y-4">
                <div class="flex justify-between items-center">
                  <span>База данных:</span>
                  <div class="badge badge-success">Online</div>
                </div>
                <div class="flex justify-between items-center">
                  <span>GPS трекинг:</span>
                  <div class="badge badge-success">Active</div>
                </div>
                <div class="flex justify-between items-center">
                  <span>Файловое хранилище:</span>
                  <div class="badge badge-warning">85%</div>
                </div>
                <div class="flex justify-between items-center">
                  <span>API запросы:</span>
                  <div class="badge badge-success">24/7</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Все пользователи системы -->
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h2 class="card-title">Пользователи системы</h2>
              <div class="tabs tabs-boxed w-full mb-4">
                <button class="tab tab-active" @click="activeUserTab = 'all'">Все</button>
                <button class="tab" @click="activeUserTab = 'drivers'">Водители</button>
                <button class="tab" @click="activeUserTab = 'managers'">Менеджеры</button>
              </div>
              
              <div class="space-y-3 max-h-80 overflow-y-auto">
                <div v-for="user in filteredUsers" :key="user.id" 
                     class="p-3 rounded-lg border-2" 
                     :class="getUserCardClass(user)">
                  <div class="flex justify-between items-start">
                    <div>
                      <p class="font-semibold">{{ user.firstname }} {{ user.lastname }}</p>
                      <p class="text-xs opacity-70">{{ user.email }}</p>
                      <p class="text-xs">{{ user.phone || 'телефон не указан' }}</p>
                    </div>
                    <div class="text-right">
                      <div class="badge" :class="getUserBadgeClass(user)">
                        {{ user.role === 'driver' ? 'Водитель' : user.role === 'manager' ? 'Менеджер' : 'Админ' }}
                      </div>
                      <div class="text-xs mt-1" :class="user.isActive ? 'text-success' : 'text-error'">
                        {{ user.isActive ? '在线' : '离线' }}
                      </div>
                    </div>
                  </div>
                  <div class="mt-2 text-xs flex justify-between">
                    <div>Заказов: {{ user.todayOrders || 0 }}</div>
                    <div>Рейтинг: ⭐{{ user.rating || 'N/A' }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Системные уведомления -->
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h2 class="card-title">Системные события</h2>
              <div class="space-y-3">
                <div class="alert alert-warning py-2">
                  <div>
                    <span class="text-sm">⚠️ Высокая нагрузка на сервер в 14:30</span>
                  </div>
                </div>
                <div class="alert alert-info py-2">
                  <div>
                    <span class="text-sm">ℹ️ Резервное копирование завершено</span>
                  </div>
                </div>
                <div class="alert alert-error py-2">
                  <div>
                    <span class="text-sm">🚨 Водитель Сидоров не передает GPS 30+ мин</span>
                  </div>
                </div>
                <div class="alert alert-success py-2">
                  <div>
                    <span class="text-sm">✅ Обновление безопасности установлено</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Быстрый доступ -->
          <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
              <h2 class="card-title">Администрирование</h2>
              <div class="grid grid-cols-2 gap-2">
                <button class="btn btn-outline btn-sm">
                  👥 Пользователи
                </button>
                <button class="btn btn-outline btn-sm">
                  📈 Аналитика
                </button>
                <button class="btn btn-outline btn-sm">
                  🔐 Роли и права
                </button>
                <button class="btn btn-outline btn-sm">
                  🗂️ База данных
                </button>
                <button class="btn btn-outline btn-sm">
                  📋 Логи
                </button>
                <button class="btn btn-outline btn-sm">
                  ⚙️ Настройки
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminDashboard',
  data() {
    return {
      user: {
        firstname: 'Администратор',
        lastname: 'Системы',
        email: 'admin@cargoflow.ru',
        role: 'admin'
      },
      currentTime: '14:25',
      activeUserTab: 'all',
      driversLoading: false,
      driversError: null,
      allUsers: [
        {
          id: 1,
          firstname: 'Алексей',
          lastname: 'Сидоров',
          email: 'driver1@cargoflow.ru',
          phone: '+7 (912) 345-67-89',
          role: 'driver',
          isActive: true,
          todayOrders: 3,
          rating: 4.8
        },
        {
          id: 2,
          firstname: 'Дмитрий',
          lastname: 'Иванов',
          email: 'driver2@cargoflow.ru',
          phone: '+7 (923) 456-78-90',
          role: 'driver',
          isActive: false,
          todayOrders: 2,
          rating: 4.5
        },
        {
          id: 3,
          firstname: 'Сергей',
          lastname: 'Кузнецов',
          email: 'driver3@cargoflow.ru',
          phone: '+7 (934) 567-89-01',
          role: 'driver',
          isActive: true,
          todayOrders: 4,
          rating: 4.9
        },
        {
          id: 4,
          firstname: 'Иван',
          lastname: 'Петров',
          email: 'manager1@cargoflow.ru',
          phone: '+7 (945) 678-90-12',
          role: 'manager',
          isActive: true,
          todayOrders: 8
        },
        {
          id: 5,
          firstname: 'Мария',
          lastname: 'Смирнова',
          email: 'manager2@cargoflow.ru',
          phone: '+7 (956) 789-01-23',
          role: 'manager',
          isActive: true,
          todayOrders: 6
        }
      ],
      allActiveOrders: [
        {
          id: 24,
          from: 'Москва, ул. Ленина 1',
          to: 'Санкт-Петербург, Невский пр. 100',
          driverName: 'Алексей Сидоров',
          driverInitials: 'АС',
          driverStatusClass: 'bg-success text-white',
          managerName: 'Иван Петров',
          status: 'В пути',
          statusClass: 'badge-warning',
          estimatedTime: '14:30',
          delay: '+20 мин',
          gpsWorking: true,
          documentsUploaded: true
        },
        {
          id: 23,
          from: 'Казань, Кремлевская 35',
          to: 'Москва, Шереметьево',
          driverName: 'Сергей Кузнецов',
          driverInitials: 'СК',
          driverStatusClass: 'bg-success text-white',
          managerName: 'Мария Смирнова',
          status: 'Погрузка',
          statusClass: 'badge-info',
          estimatedTime: '12:45',
          delay: 'по графику',
          gpsWorking: true,
          documentsUploaded: false
        },
        {
          id: 22,
          from: 'Екатеринбург, ул. Мира 15',
          to: 'Челябинск, пр. Ленина 89',
          driverName: 'Дмитрий Иванов',
          driverInitials: 'ДИ',
          driverStatusClass: 'bg-error text-white',
          managerName: 'Иван Петров',
          status: 'Проблема',
          statusClass: 'badge-error',
          estimatedTime: '11:20',
          delay: 'Поломка ТС',
          gpsWorking: false,
          documentsUploaded: false
        }
      ]
    }
  },
  computed: {
    filteredUsers() {
      if (this.activeUserTab === 'drivers') {
        return this.allUsers.filter(user => user.role === 'driver');
      } else if (this.activeUserTab === 'managers') {
        return this.allUsers.filter(user => user.role === 'manager');
      }
      return this.allUsers;
    }
  },
  methods: {
    onLogout() {
      console.log('Admin logout clicked')
    },
    getUserCardClass(user) {
      if (!user.isActive) return 'border-error bg-error bg-opacity-10';
      if (user.role === 'driver') return 'border-success bg-success bg-opacity-10';
      if (user.role === 'manager') return 'border-primary bg-primary bg-opacity-10';
      return 'border-base-300';
    },
    getUserBadgeClass(user) {
      if (user.role === 'driver') return 'badge-success';
      if (user.role === 'manager') return 'badge-primary';
      return 'badge-secondary';
    }
  },
  mounted() {
    setInterval(() => {
      const now = new Date()
      this.currentTime = now.toLocaleTimeString('ru-RU', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }, 60000)
  }
}
</script>