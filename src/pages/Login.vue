<template>
    <div>
        <h1>Логин</h1>
        <form @submit.prevent="login">
            <input v-model="email" type="email" placeholder="Email" />
            <input v-model="password" type="password" placeholder="Пароль" />
            <button type="submit">Войти</button>
        </form>
        <p v-if="error">{{ error }}</p>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import router from '../router'

const email = ref('')
const password = ref('')
const error = ref('')

const login = async () => {
    try {
        const res = await axios.post('http://127.0.0.1:8000/login', {
            email: email.value,
            password: password.value,
        })
        console.log('Успешный логин:', res.data)
        router.push('/')
    } catch (err) {
        error.value = 'Ошибка входа'
    }
}
</script>