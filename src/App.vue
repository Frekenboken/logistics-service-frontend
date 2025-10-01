<template>
  <div>
    <nav>
      <!-- ссылки -->
      <router-link to="/">Главная</router-link> |
      <router-link to="/login">Логин</router-link> |
      <router-link to="/register">Регистрация</router-link>
    </nav>

    <!-- сюда будет подставляться текущая страница -->
    <router-view />
  </div>
</template>