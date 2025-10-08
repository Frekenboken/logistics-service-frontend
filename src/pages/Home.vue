<template>
  <div class="min-h-screen bg-base-100 flex flex-col items-center justify-center">
    <!-- Заголовок -->
    <header class="mb-10 text-center">
      <h1 class="text-5xl font-bold text-primary">Logistics Service</h1>
      <p class="text-base-content mt-2">Управляйте перевозками легко и быстро</p>
    </header>

    <!-- Кнопки -->
    <div class="flex gap-6">
      <router-link
        to="/login"
        class="btn btn-primary px-6 py-3"
      >Войти</router-link>

      <router-link
        to="/register"
        class="btn btn-accent px-6 py-3"
      >Регистрация</router-link>
    </div>

    <!-- Футер -->
    <footer class="mt-20 text-base-content text-sm opacity-70">
      © 2025 Logistics Service
    </footer>
  </div>
</template>
