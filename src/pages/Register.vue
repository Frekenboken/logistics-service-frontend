<template>
    <div>
        <h1>Регистрация</h1>
        <form @submit.prevent="register">
            <input v-model="email" type="email" placeholder="Email" />
            <input v-model="password" type="password" placeholder="Пароль" />
            <button type="submit">Зарегистрироваться</button>
        </form>
        <p v-if="message">{{ message }}</p>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const email = ref('')
const password = ref('')
const message = ref('')

const register = async () => {
    try {
        const res = await axios.post('http://127.0.0.1:8000/register', {
            email: email.value,
            password: password.value,
        })
        message.value = 'Регистрация успешна!'
        console.log(res.data)
    } catch (err) {
        message.value = 'Ошибка при регистрации'
    }
}
</script>