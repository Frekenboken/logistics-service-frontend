<template>
  <dialog ref="modalRef" class="modal">
    <div class="modal-box max-w-2xl max-h-[90vh] overflow-y-auto">
      <!-- Заголовок -->
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-primary">📦 Новая заявка на перевозку</h1>
      </div>

      <!-- Форма -->
      <form @submit.prevent="onSubmit" class="space-y-6">
        <!-- Маршрут -->
        <div class="space-y-4">
          <div>
            <label class="block text-gray-700 mb-2">Адрес погрузки</label>
            <input v-model="formData.from_" type="text" required placeholder="Введите адрес погрузки"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>

          <div>
            <label class="block text-gray-700 mb-2">Адрес разгрузки</label>
            <input v-model="formData.to" type="text" required placeholder="Введите адрес разгрузки"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>
        </div>

        <!-- Информация о грузе -->
        <div>
          <label class="block text-gray-700 mb-2">Содержимое груза</label>
          <input v-model="formData.cargo_content" type="text" required placeholder="Введите содержимое груза"
            class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-gray-700 mb-2">Вес, кг</label>
            <input v-model.number="formData.weight" type="number" required min="1" placeholder="0"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>

          <div>
            <label class="block text-gray-700 mb-2">Объем, м³</label>
            <input v-model.number="formData.volume" type="number" required min="0.1" step="0.1" placeholder="0"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>
        </div>

        <!-- Временные поля -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-gray-700 mb-2">Предполагаемое время доставки</label>
            <input v-model="formData.estimated_delivery_time" type="datetime-local" required
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>

          <div>
            <label class="block text-gray-700 mb-2">Объявленная стоимость, руб</label>
            <input v-model.number="formData.declared_value" type="number" required min="0" step="0.01"
              placeholder="0.00"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>
        </div>

        <!-- Описание груза -->
        <div>
          <label class="block text-gray-700 mb-2">Примечания</label>
          <textarea v-model="formData.notes"
            class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-20"
            placeholder="Примечания к грузу, особенности перевозки..."></textarea>
        </div>

        <!-- Информация об отправителе -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-gray-700 mb-2">Имя отправителя</label>
            <input v-model="formData.sender_name" type="text" required placeholder="ФИО отправителя"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>

          <div>
            <label class="block text-gray-700 mb-2">Телефон отправителя</label>
            <input v-model="formData.sender_phone" type="tel" required placeholder="+7XXXXXXXXXX"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>
        </div>

        <!-- Информация о получателе -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-gray-700 mb-2">Имя получателя</label>
            <input v-model="formData.recipient_name" type="text" required placeholder="ФИО получателя"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>

          <div>
            <label class="block text-gray-700 mb-2">Телефон получателя</label>
            <input v-model="formData.recipient_phone" type="tel" required placeholder="+7XXXXXXXXXX"
              class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
          </div>
        </div>

        <!-- Выбор водителя -->
        <div>
          <label class="block text-gray-700 mb-2">Водитель</label>
          <select v-model="formData.driver_id" required
            class="text-accent-content w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option value="">Выберите водителя</option>
            <option v-for="driver in drivers" :key="driver.id" :value="driver.id">
              {{ driver.firstname }} {{ driver.lastname }}
              <!-- <template v-if="driver.driver?.is_active">(На заказе)</template>
<template v-else>(Свободен)</template> -->
            </option>
          </select>
        </div>

        <!-- Сообщение об ошибке -->
        <p v-if="error" class="text-red-500 text-center">{{ error }}</p>

        <!-- Кнопки -->
        <div class="modal-action">
          <button type="button" @click="close" class="btn btn-ghost" :disabled="creating">
            Отмена
          </button>
          <button type="submit" :disabled="creating" class="btn btn-primary">
            {{ creating ? 'Создание...' : 'Создать заявку' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Фон для закрытия -->
    <form method="dialog" class="modal-backdrop">
      <button @click="close">close</button>
    </form>
  </dialog>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useApplicationsStore } from '../stores/applications'
import { useDriversStore } from '../stores/drivers'

const applicationsStore = useApplicationsStore()
const driversStore = useDriversStore()
const { creating, error } = storeToRefs(applicationsStore)
const { drivers } = storeToRefs(driversStore)
const { createApplication } = applicationsStore
const { fetchDrivers } = driversStore

const modalRef = ref(null)

// Данные формы
const formData = reactive({
  from_: '',
  to: '',
  weight: '',
  volume: '',
  cargo_content: '',
  notes: '',
  declared_value: '',
  estimated_delivery_time: '',
  sender_name: '',
  sender_phone: '',
  recipient_name: '',
  recipient_phone: '',
  driver_id: ''
})

const emit = defineEmits(['created'])

const open = () => {
  modalRef.value?.showModal()
}

const close = () => {
  modalRef.value?.close()
  resetForm()
}

const resetForm = () => {
  Object.assign(formData, {
    from_: '',
    to: '',
    weight: '',
    volume: '',
    cargo_content: '',
    notes: '',
    declared_value: '',
    estimated_delivery_time: '',
    sender_name: '',
    sender_phone: '',
    recipient_name: '',
    recipient_phone: '',
    driver_id: ''
  })
  applicationsStore.error = null
}

const onSubmit = async () => {
  try {
    // Если время не выбрано, устанавливаем значение по умолчанию
    if (!formData.estimated_delivery_time) {
      formData.estimated_delivery_time = getDefaultDeliveryTime()
    }

    await createApplication(formData)
    emit('created')
    close()
  } catch (err) {
    console.error('Ошибка при создании заявки:', err)
  }
}

// onMounted(() => {
//   // Загружаем водителей при монтировании компонента
//   if (!drivers.value.length) {
//     fetchDrivers()
//   }
// })

defineExpose({
  open,
  close
})
</script>