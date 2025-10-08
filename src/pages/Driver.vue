<template>
  <div class="min-h-screen bg-base-100 flex flex-col items-center p-4 lg:p-8">
    <!-- Header -->
    <!-- <header class="w-full flex justify-between items-center mb-8">
    </header> -->

    <!-- Loader -->
    <div v-if="!user" class="text-base-content text-opacity-70">Загрузка...</div>

    <!-- Content -->
    <div v-else class="w-full max-w-4xl">
      <!-- Welcome Card -->
      <div class="card bg-base-100 shadow-xl mb-6">
        <div class="card-body py-4">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-lg">
                Здравствуйте, 
                <span class="font-semibold">{{ user.firstname }} {{ user.lastname }}</span>!
              </p>
              <p class="text-sm opacity-70">Ваш рейтинг: ⭐{{ user.rating }}/5</p>
            </div>
            <div class="text-right">
              <p class="font-mono text-lg">{{ currentTime }}</p>
              <p class="text-sm opacity-70">Сегодня: {{ completedToday }}/{{ plannedToday }} рейсов</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Driver Dashboard -->
      <div v-if="user.role === 'driver'" class="space-y-6">
        
        <!-- Текущий заказ -->
        <div class="card bg-base-100 shadow-xl" v-if="currentOrder">
          <div class="card-body">
            <div class="flex justify-between items-start mb-4">
              <h2 class="card-title">Текущий заказ</h2>
              <div class="badge badge-lg" :class="currentOrder.statusClass">
                {{ currentOrder.status }}
              </div>
            </div>
            
            <!-- Информация о заказе -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                    1
                  </div>
                  <div>
                    <p class="font-semibold">Погрузка</p>
                    <p class="text-sm opacity-70">{{ currentOrder.from }}</p>
                    <p class="text-xs opacity-50">{{ currentOrder.loadingTime }}</p>
                  </div>
                </div>
                
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white">
                    2
                  </div>
                  <div>
                    <p class="font-semibold">Разгрузка</p>
                    <p class="text-sm opacity-70">{{ currentOrder.to }}</p>
                    <p class="text-xs opacity-50">{{ currentOrder.unloadingTime }}</p>
                  </div>
                </div>
              </div>
              
              <div class="bg-base-200 rounded-lg p-4">
                <h3 class="font-semibold mb-2">Детали груза</h3>
                <div class="space-y-1 text-sm">
                  <p>📦 {{ currentOrder.cargoType }}</p>
                  <p>⚖️ Вес: {{ currentOrder.weight }}</p>
                  <p>📏 Объем: {{ currentOrder.volume }}</p>
                  <p>👤 Менеджер: {{ currentOrder.manager }}</p>
                </div>
              </div>
            </div>

            <!-- Кнопки управления -->
            <div class="flex flex-wrap gap-3 justify-center">
              <button 
                v-for="action in availableActions" 
                :key="action.name"
                @click="handleAction(action)"
                class="btn" 
                :class="action.class"
                :disabled="action.disabled">
                {{ action.icon }} {{ action.name }}
              </button>
            </div>
          </div>
        </div>

        <!-- Нет активных заказов -->
        <div class="card bg-base-100 shadow-xl" v-else>
          <div class="card-body text-center py-8">
            <div class="text-6xl mb-4">🚛</div>
            <h2 class="card-title justify-center">Нет активных заказов</h2>
            <p class="opacity-70 mb-4">Ожидайте назначения нового рейса</p>
            <button class="btn btn-outline btn-sm">
              🔄 Обновить
            </button>
          </div>
        </div>

        <!-- Статистика дня -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="stat bg-base-200 rounded-lg p-4 text-center">
            <div class="stat-title">Запланировано</div>
            <div class="stat-value text-xl">{{ plannedToday }}</div>
          </div>
          <div class="stat bg-base-200 rounded-lg p-4 text-center">
            <div class="stat-title">Выполнено</div>
            <div class="stat-value text-xl text-success">{{ completedToday }}</div>
          </div>
          <div class="stat bg-base-200 rounded-lg p-4 text-center">
            <div class="stat-title">В пути</div>
            <div class="stat-value text-xl text-warning">{{ inProgress }}</div>
          </div>
          <div class="stat bg-base-200 rounded-lg p-4 text-center">
            <div class="stat-title">Заработок</div>
            <div class="stat-value text-xl text-primary">{{ earnings }} ₽</div>
          </div>
        </div>

        <!-- Документы и фото -->
        <div class="card bg-base-100 shadow-xl">
          <div class="card-body">
            <h2 class="card-title">Документы к заказу</h2>
            <div v-if="currentOrder">
              <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div 
                  v-for="doc in documents" 
                  :key="doc.id"
                  class="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:bg-base-200 transition-colors"
                  @click="uploadDocument(doc.type)">
                  <div class="text-2xl mb-2">{{ doc.icon }}</div>
                  <p class="text-sm font-semibold">{{ doc.name }}</p>
                  <p v-if="doc.uploaded" class="text-xs text-success">✅ Загружено</p>
                  <p v-else class="text-xs opacity-50">Нажмите для загрузки</p>
                </div>
              </div>
              
              <div class="alert alert-info">
                <div>
                  <span class="text-sm">📸 Фотографируйте документы четко и полностью</span>
                </div>
              </div>
            </div>
            <div v-else class="text-center py-4 opacity-70">
              Нет активного заказа для загрузки документов
            </div>
          </div>
        </div>

        <!-- Следующие заказы -->
        <div class="card bg-base-100 shadow-xl" v-if="nextOrders.length > 0">
          <div class="card-body">
            <h2 class="card-title">Следующие заказы</h2>
            <div class="space-y-3">
              <div 
                v-for="order in nextOrders" 
                :key="order.id"
                class="p-3 rounded-lg border-2 border-base-300">
                <div class="flex justify-between items-start">
                  <div>
                    <p class="font-semibold">#{{ order.id }} {{ order.route }}</p>
                    <p class="text-sm opacity-70">{{ order.time }}</p>
                  </div>
                  <div class="badge badge-outline">
                    {{ order.status }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Экстренные действия -->
        <div class="card bg-base-100 shadow-xl">
          <div class="card-body">
            <h2 class="card-title">Экстренные ситуации</h2>
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <button class="btn btn-outline btn-error btn-sm">
                🚨 ДТП
              </button>
              <button class="btn btn-outline btn-warning btn-sm">
                🔧 Поломка
              </button>
              <button class="btn btn-outline btn-info btn-sm">
                🕒 Задержка
              </button>
              <button class="btn btn-outline btn-sm">
                📞 Вызов менеджера
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Other Roles -->
      <div v-else class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <div class="bg-base-200 p-4 rounded-lg">
            <h2 class="font-bold mb-2">Общая информация</h2>
            <p class="text-base-content text-opacity-80">Нет специфических прав</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DriverDashboard',
  data() {
    return {
      user: {
        firstname: 'Алексей',
        lastname: 'Сидоров',
        email: 'driver@cargoflow.ru',
        role: 'driver',
        rating: 4.8
      },
      currentTime: '14:25',
      completedToday: 2,
      plannedToday: 4,
      inProgress: 1,
      earnings: '4,800',
      currentOrder: {
        id: 24,
        from: 'Москва, складской комплекс "Логистик", въезд №3',
        to: 'Санкт-Петербург, ТК "Мегаполис", зона разгрузки Б',
        cargoType: 'Электроника и бытовая техника',
        weight: '850 кг',
        volume: '12 м³',
        manager: 'Иван Петров',
        loadingTime: 'Завершено в 08:30',
        unloadingTime: 'Ожидается к 18:00',
        status: 'В пути',
        statusClass: 'badge-warning'
      },
      availableActions: [
        { name: 'Начать движение', icon: '🚙', class: 'btn-primary', handler: 'startDriving' },
        { name: 'Прибыл на место', icon: '📍', class: 'btn-accent', handler: 'arrive' },
        { name: 'Загрузить документы', icon: '📄', class: 'btn-outline', handler: 'uploadDocs' },
        { name: 'Завершить рейс', icon: '✅', class: 'btn-success', handler: 'complete', disabled: false }
      ],
      documents: [
        { id: 1, name: 'ТТН', type: 'ttn', icon: '📋', uploaded: true },
        { id: 2, name: 'CMR', type: 'cmr', icon: '🌐', uploaded: false },
        { id: 3, name: 'Накладная', type: 'invoice', icon: '🧾', uploaded: true },
        { id: 4, name: 'Фото груза', type: 'cargo_photo', icon: '📦', uploaded: false }
      ],
      nextOrders: [
        { id: 25, route: 'Москва → Казань', time: 'Завтра, 09:00', status: 'Ожидает' },
        { id: 26, route: 'Казань → Нижний Новгород', time: 'Послезавтра, 14:00', status: 'Запланирован' }
      ]
    }
  },
  methods: {
    onLogout() {
      console.log('Driver logout clicked')
    },
    handleAction(action) {
      if (action.handler && !action.disabled) {
        console.log(`Action: ${action.handler}`)
        // Здесь будет логика для каждого действия
      }
    },
    uploadDocument(type) {
      console.log(`Upload document: ${type}`)
      // Логика загрузки документа
    }
  },
  mounted() {
    // Обновление времени каждую минуту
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