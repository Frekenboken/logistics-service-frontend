<template>
  <dialog ref="modalRef" class="modal">
    <div class="modal-box max-w-xs">
      <!-- Контент -->
      <div class="text-center space-y-4">
        <div class="text-lg font-semibold text-gray-700">{{ userFullName }}</div>
        
        <div class="relative">
          <div 
            class="text-2xl font-bold text-primary cursor-pointer py-3 px-4 rounded-xl transition-all duration-200 hover:text-primary/80"
            @click="copyPhone"
            @mouseenter="isHovered = true"
            @mouseleave="isHovered = false"
          >
            {{ userPhone }}
          </div>
          
          <!-- Bubble notification -->
          <div 
            v-if="showCopied" 
            class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-success text-success-content px-4 py-2 rounded-lg shadow-lg border border-success/20"
          >
            <div class="flex items-center gap-2 text-sm font-medium">
              <span class="text-base">✓</span>
              <span>Скопировано!</span>
            </div>
          </div>

          <!-- Hover tooltip -->
          <div 
            v-if="isHovered && !showCopied"
            class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-600 text-white px-3 py-1.5 rounded-lg text-xs whitespace-nowrap"
          >
            Нажмите чтобы скопировать
            <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-600 rotate-45"></div>
          </div>
        </div>
      </div>

      <!-- Кнопка закрытия -->
      <div class="modal-action justify-center mt-6">
        <button 
          type="button" 
          @click="close" 
          class="btn btn-ghost btn-sm transition-all duration-200 hover:bg-base-300"
        >
          Закрыть
        </button>
      </div>
    </div>
    
    <!-- Фон для закрытия -->
    <form method="dialog" class="modal-backdrop">
      <button>close</button>
    </form>
  </dialog>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  fullName: {
    type: String,
    default: ''
  },
  phone: {
    type: String,
    default: ''
  }
})

const modalRef = ref(null)
const showCopied = ref(false)
const isHovered = ref(false)

const userFullName = computed(() => props.fullName)
const userPhone = computed(() => props.phone)

const copyPhone = async () => {
  try {
    await navigator.clipboard.writeText(userPhone.value)
    showCopied.value = true
    
    setTimeout(() => {
      showCopied.value = false
      isHovered.value = false
    }, 1500)
    
  } catch (err) {
    const textArea = document.createElement('textarea')
    textArea.value = userPhone.value
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand('copy')
    document.body.removeChild(textArea)
    
    showCopied.value = true
    setTimeout(() => {
      showCopied.value = false
      isHovered.value = false
    }, 1500)
  }
}

const open = () => {
  modalRef.value?.showModal()
}

const close = () => {
  modalRef.value?.close()
  showCopied.value = false
  isHovered.value = false
}

defineExpose({
  open,
  close
})
</script>