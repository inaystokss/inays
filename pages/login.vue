<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-900">
    <div class="w-full max-w-md p-8 space-y-6 bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-2xl">
      <h1 class="text-2xl font-bold text-center text-cyan-400">Login</h1>
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label for="email" class="block text-sm font-medium text-gray-300">Email</label>
          <input
            type="email"
            id="email"
            v-model="email"
            required
            class="block w-full p-2 mt-1 border border-transparent rounded-md shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/50"
          />
        </div>
        <div>
          <label for="password" class="block text-sm font-medium text-gray-300">Password</label>
          <input
            type="password"
            id="password"
            v-model="password"
            required
            class="block w-full p-2 mt-1 border border-transparent rounded-md shadow-sm focus:border-cyan-400 focus:ring focus:ring-cyan-400/50"
          />
        </div>
        <button
          type="submit"
          class="w-full p-2 mt-4 text-white bg-cyan-500 rounded-md hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Реактивные переменные
const email = ref('')
const password = ref('')
const isLoading = ref(false)
const errorMessage = ref('')

// Обработчик логина
const handleLogin = async () => {
  // Сброс ошибок
  errorMessage.value = ''
  
  // Валидация
  if (!email.value.trim()) {
    errorMessage.value = 'Email is required'
    return
  }
  
  if (!password.value.trim()) {
    errorMessage.value = 'Password is required'
    return
  }
  
  // Проверка email формата
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value)) {
    errorMessage.value = 'Please enter a valid email'
    return
  }
  
  // Начало загрузки
  isLoading.value = true
  
  try {
    // Имитация запроса к API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Сохраняем в localStorage
    localStorage.setItem('isAuthenticated', 'true')
    localStorage.setItem('userEmail', email.value)
    
    // Редирект
    router.push('/')
    
    // Можно также показать уведомление
    console.log('Login successful for:', email.value)
    
  } catch (error) {
    errorMessage.value = 'Login failed. Please try again.'
    console.error('Login error:', error)
  } finally {
    isLoading.value = false
  }
}
</script>