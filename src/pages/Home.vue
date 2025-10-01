<template>
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">

        <!-- Основной контент -->
        <div class="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
            <div class="max-w-4xl w-full">
                <!-- Навигация -->
                <nav class="flex justify-between items-center mb-16">
                    <div class="flex items-center space-x-2">
                        <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
                            </svg>
                        </div>
                        <span class="text-2xl font-bold text-gray-800">LogiFlow</span>
                    </div>
                    <div class="hidden md:flex space-x-8">
                        <a href="#" class="text-gray-600 hover:text-blue-600 transition-colors duration-200">Услуги</a>
                        <a href="#" class="text-gray-600 hover:text-blue-600 transition-colors duration-200">О
                            компании</a>
                        <a href="#"
                            class="text-gray-600 hover:text-blue-600 transition-colors duration-200">Контакты</a>
                    </div>
                </nav>

                <!-- Главный контент -->
                <div class="text-center">
                    <!-- Заголовок -->
                    <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
                        <span class="block">Современная</span>
                        <span class="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                            логистика
                        </span>
                    </h1>

                    <!-- Подзаголовок -->
                    <p class="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                        Эффективные логистические решения для вашего бизнеса.
                        Быстро, надежно и по доступным ценам.
                    </p>

                    <!-- Ключевые преимущества -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
                        <div class="glass-card p-6 rounded-2xl">
                            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Быстрая доставка</h3>
                            <p class="text-gray-600 text-sm">Оптимальные маршруты и сроки доставки</p>
                        </div>

                        <div class="glass-card p-6 rounded-2xl">
                            <div
                                class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z">
                                    </path>
                                </svg>
                            </div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Надежность</h3>
                            <p class="text-gray-600 text-sm">Гарантия сохранности ваших грузов</p>
                        </div>

                        <div class="glass-card p-6 rounded-2xl">
                            <div
                                class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                            </div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Эффективность</h3>
                            <p class="text-gray-600 text-sm">Снижение затрат на логистику</p>
                        </div>
                    </div>

                    <!-- Кнопки действий -->
                    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <router-link to="/register"
                            class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center space-x-2">
                            <span>Начать работу</span>
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                            </svg>
                        </router-link>

                        <router-link to="/login"
                            class="glass-card text-gray-700 px-8 py-4 rounded-2xl font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 border border-white border-opacity-50">
                            Войти в систему
                        </router-link>
                    </div>

                    <!-- Дополнительная информация -->
                    <div class="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div class="text-2xl font-bold text-blue-600">500+</div>
                            <div class="text-sm text-gray-600">Клиентов</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-green-600">24/7</div>
                            <div class="text-sm text-gray-600">Поддержка</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-purple-600">50+</div>
                            <div class="text-sm text-gray-600">Городов</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-orange-600">99%</div>
                            <div class="text-sm text-gray-600">Надежность</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
// Composition API
import { ref, onMounted } from 'vue'

// Можно добавить любую логику, если потребуется
const isLoaded = ref(false)

onMounted(() => {
    isLoaded.value = true
})
</script>