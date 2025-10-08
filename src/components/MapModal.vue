<template>
  <dialog ref="modalRef" class="modal">
    <div class="modal-box max-w-4xl max-h-[90vh] overflow-y-auto">
      <!-- Заголовок -->
      <div class="text-center mb-6">
        <h1 class="text-2xl font-bold text-primary">🗺️ Просмотр карты</h1>
        <p class="text-gray-600 mt-2">Координаты: {{ currentCoordinates.lat.toFixed(6) }}, {{
          currentCoordinates.lng.toFixed(6) }}</p>
      </div>

      <!-- Контейнер для карты -->
      <div class="space-y-4">
        <!-- Элементы управления -->
        <div class="flex flex-wrap gap-4 items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div class="flex gap-2">
            <button @click="addRandomMarker" class="btn btn-sm btn-outline">
              📌 Добавить маркер
            </button>
            <button @click="clearMarkers" class="btn btn-sm btn-outline">
              🗑️ Очистить маркеры
            </button>
            <button @click="fitToMarkers" class="btn btn-sm btn-outline">
              🔍 Показать все
            </button>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-600">Масштаб:</span>
            <button @click="zoomIn" class="btn btn-sm btn-ghost">+</button>
            <span class="text-sm font-mono">{{ currentZoom }}</span>
            <button @click="zoomOut" class="btn btn-sm btn-ghost">-</button>
          </div>
        </div>

        <!-- Контейнер карты -->
        <div ref="mapContainer" class="w-full h-96 rounded-lg border-2 border-gray-300 shadow-md"></div>

        <!-- Список маркеров -->
        <div v-if="markers.length > 0" class="bg-gray-50 rounded-lg p-4">
          <h3 class="font-semibold mb-3">Добавленные маркеры:</h3>
          <div class="space-y-2 max-h-32 overflow-y-auto">
            <div v-for="(marker, index) in markers" :key="index"
              class="flex items-center justify-between p-2 bg-white rounded border">
              <span class="text-sm">
                📍 Маркер {{ index + 1 }}:
                {{ marker.lat.toFixed(4) }}, {{ marker.lng.toFixed(4) }}
              </span>
              <button @click="removeMarker(index)" class="btn btn-xs btn-ghost text-red-500">
                ✕
              </button>
            </div>
          </div>
        </div>

        <!-- Информация о карте -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div class="text-center p-2 bg-blue-50 rounded">
            <div class="font-semibold">Маркеры</div>
            <div class="text-lg">{{ markers.length }}</div>
          </div>
          <div class="text-center p-2 bg-green-50 rounded">
            <div class="font-semibold">Масштаб</div>
            <div class="text-lg">{{ currentZoom }}</div>
          </div>
          <div class="text-center p-2 bg-purple-50 rounded">
            <div class="font-semibold">Центр карты</div>
            <div class="text-xs">{{ currentCoordinates.lat.toFixed(4) }}, {{ currentCoordinates.lng.toFixed(4) }}</div>
          </div>
        </div>
      </div>

      <!-- Кнопки -->
      <div class="modal-action mt-6">
        <button type="button" @click="close" class="btn btn-ghost">
          Закрыть
        </button>
        <button @click="exportCoordinates" class="btn btn-primary">
          Экспорт координат
        </button>
      </div>
    </div>

    <!-- Фон для закрытия -->
    <form method="dialog" class="modal-backdrop">
      <button @click="close">close</button>
    </form>
  </dialog>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'

// Leaflet импорты
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Исправление иконок для Leaflet (важно для правильного отображения маркеров)
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const modalRef = ref(null)
const mapContainer = ref(null)

// Состояние карты
const map = ref(null)
const currentZoom = ref(10)
const currentCoordinates = reactive({
  lat: 55.7558,
  lng: 37.6173
})

// Маркеры
const markers = ref([])
const markerLayer = ref(null)

// Инициализация карты
const initializeMap = () => {
  if (!mapContainer.value) return

  // Создаем карту
  map.value = L.map(mapContainer.value).setView(
    [currentCoordinates.lat, currentCoordinates.lng],
    currentZoom.value
  )

  // Добавляем слой тайлов (OpenStreetMap)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map.value)

  // Создаем слой для маркеров
  markerLayer.value = L.layerGroup().addTo(map.value)

  // Следим за изменениями карты
  map.value.on('move', updateCurrentCoordinates)
  map.value.on('zoom', updateCurrentZoom)

  // Добавляем клик по карте
  map.value.on('click', onMapClick)

  // Добавляем несколько начальных маркеров
  addInitialMarkers()
}

// Добавление начальных маркеров
const addInitialMarkers = () => {
  const initialPoints = [
    { lat: 55.7558, lng: 37.6173, title: 'Москва' },
    { lat: 59.9343, lng: 30.3351, title: 'Санкт-Петербург' },
    { lat: 56.3269, lng: 44.0055, title: 'Нижний Новгород' }
  ]

  initialPoints.forEach(point => {
    addMarker(point.lat, point.lng, point.title)
  })

  // Центрируем карту по всем маркерам
  setTimeout(fitToMarkers, 100)
}

// Добавление маркера
const addMarker = (lat, lng, title = 'Маркер') => {
  const marker = L.marker([lat, lng])
    .addTo(markerLayer.value)
    .bindPopup(`<b>${title}</b><br>Широта: ${lat.toFixed(4)}<br>Долгота: ${lng.toFixed(4)}`)

  markers.value.push({ lat, lng, title, marker })
  return marker
}

// Обработчик клика по карте
const onMapClick = (e) => {
  const { lat, lng } = e.latlng
  const markerNumber = markers.value.length + 1
  addMarker(lat, lng, `Маркер ${markerNumber}`)
}

// Добавление случайного маркера
const addRandomMarker = () => {
  const lat = currentCoordinates.lat + (Math.random() - 0.5) * 0.2
  const lng = currentCoordinates.lng + (Math.random() - 0.5) * 0.2
  const markerNumber = markers.value.length + 1
  addMarker(lat, lng, `Случайный маркер ${markerNumber}`)
}

// Удаление маркера
const removeMarker = (index) => {
  if (markers.value[index]) {
    markerLayer.value.removeLayer(markers.value[index].marker)
    markers.value.splice(index, 1)
  }
}

// Очистка всех маркеров
const clearMarkers = () => {
  markerLayer.value.clearLayers()
  markers.value = []
}

// Приближение к маркерам
const fitToMarkers = () => {
  if (markers.value.length === 0) return

  const group = new L.featureGroup(markers.value.map(m => m.marker))
  map.value.fitBounds(group.getBounds().pad(0.1))
}

// Обновление текущих координат
const updateCurrentCoordinates = () => {
  const center = map.value.getCenter()
  currentCoordinates.lat = center.lat
  currentCoordinates.lng = center.lng
}

// Обновление текущего масштаба
const updateCurrentZoom = () => {
  currentZoom.value = map.value.getZoom()
}

// Приближение
const zoomIn = () => {
  map.value.zoomIn()
}

// Отдаление
const zoomOut = () => {
  map.value.zoomOut()
}

// Экспорт координат
const exportCoordinates = () => {
  const coords = markers.value.map((m, i) =>
    `Маркер ${i + 1}: ${m.lat.toFixed(6)}, ${m.lng.toFixed(6)}`
  ).join('\n')

  if (coords) {
    navigator.clipboard.writeText(coords)
    alert('Координаты скопированы в буфер обмена!')
  } else {
    alert('Нет маркеров для экспорта')
  }
}

// Открытие/закрытие модального окна
const open = () => {
  modalRef.value?.showModal()
  // Инициализируем карту при открытии, если еще не инициализирована
  setTimeout(() => {
    if (!map.value) {
      initializeMap()
    } else {
      map.value.invalidateSize()
    }
  }, 100)
}

const close = () => {
  modalRef.value?.close()
}

// Очистка при размонтировании
onUnmounted(() => {
  if (map.value) {
    map.value.remove()
  }
})

defineExpose({
  open,
  close
})
</script>

<style scoped>
/* Дополнительные стили для карты */
.leaflet-container {
  font-family: inherit;
}

/* Улучшение внешнего вида попапов */
:deep(.leaflet-popup-content) {
  font-family: inherit;
  margin: 12px;
}

:deep(.leaflet-popup-content-wrapper) {
  border-radius: 8px;
}
</style>