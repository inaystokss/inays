<template>
  <div class="flex min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
    
    <!-- SIDEBAR -->
    <aside
      v-if="isMenuOpen"
      class="fixed top-0 left-0 w-64 h-full bg-slate-800/90 backdrop-blur-xl shadow-2xl border-r border-slate-700/50 flex flex-col items-center py-8 z-40"
    >
      <!-- Logo -->
      <div class="mb-8 text-center">
        <img src="/city.jpg" class="w-16 h-16 rounded-full border-2 border-cyan-400/50 shadow-lg" />
        <p class="text-cyan-400 text-sm font-mono mt-2">Water Monitoring</p>
      </div>

      <!-- NAVIGATION -->
      <nav class="flex flex-col space-y-3 w-full px-4">
        
        <!-- HOME -->
        <NuxtLink
          to="/"
          class="p-3 rounded-xl transition-all hover:bg-cyan-500/20 border border-transparent hover:border-cyan-400/30 group"
          :class="{ 'bg-cyan-500/30 border-cyan-400/50 shadow-lg': route.path === '/' }"
          @click="maybeCloseMenu"
        >
          <div class="flex items-center space-x-3">
            <span></span>
            <span class="text-white group-hover:text-cyan-300">Home</span>
          </div>
        </NuxtLink>

        <!-- MAP -->
        <NuxtLink
          to="/map"
          class="p-3 rounded-xl transition-all hover:bg-cyan-500/20 border border-transparent hover:border-cyan-400/30 group"
          :class="{ 'bg-cyan-500/30 border-cyan-400/50 shadow-lg': route.path.startsWith('/map') }"
          @click="maybeCloseMenu"
        >
          <div class="flex items-center space-x-3">
            <span></span>
            <span class="text-white group-hover:text-cyan-300">Interactive Map</span>
          </div>
        </NuxtLink>

        <!-- ANALYTICS -->
        <NuxtLink
          to="/analytics"
          class="p-3 rounded-xl transition-all hover:bg-cyan-500/20 border border-transparent hover:border-cyan-400/30 group"
          :class="{ 'bg-cyan-500/30 border-cyan-400/50 shadow-lg': route.path.startsWith('/analytics') }"
          @click="maybeCloseMenu"
        >
          <div class="flex items-center space-x-3">
            <span></span>
            <span class="text-white group-hover:text-cyan-300">Analytics</span>
          </div>
        </NuxtLink>

        <!-- LOGIN -->
        <NuxtLink
          to="/login"
          class="p-3 rounded-xl transition-all hover:bg-cyan-500/20 border border-transparent hover:border-cyan-400/30 group"
          :class="{ 'bg-cyan-500/30 border-cyan-400/50 shadow-lg': route.path.startsWith('/login') }"
          @click="maybeCloseMenu"
        >
          <div class="flex items-center space-x-3">
            <span></span>
            <span class="text-white group-hover:text-cyan-300">Login</span>
          </div>
        </NuxtLink>

        <div class="w-full h-px bg-slate-600/50 my-4"></div>
      </nav>

      <!-- SYSTEM STATUS -->
      <div class="mt-auto w-full px-4">
        <div class="p-3 rounded-xl bg-slate-700/50 border border-slate-600/50">
          <div class="flex items-center space-x-2">
            <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span class="text-green-400 text-xs font-mono">SYSTEM ONLINE</span>
          </div>
        </div>
      </div>

    </aside>

    <!-- OVERLAY MOBILE -->
    <div
      v-if="isMenuOpen"
      class="fixed inset-0 bg-black/50 z-30 lg:hidden"
      @click="toggleMenu"
    ></div>

    <!-- BURGER BUTTON -->
    <div
      class="fixed top-6 left-6 z-50 bg-slate-800/90 backdrop-blur-xl rounded-2xl p-3 border border-slate-700/50 hover:border-cyan-400/30 cursor-pointer"
      @click="toggleMenu"
    >
      <span class="text-white text-xl">{{ isMenuOpen ? '✖' : '☰' }}</span>
    </div>

    <!-- MAIN CONTENT -->
    <main class="flex-1 transition-all duration-300" :class="{ 'lg:ml-64': isMenuOpen }">
      <div class="p-6">
        <Transition name="fade" mode="out-in">
          <slot />
        </Transition>
      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const isMenuOpen = ref(true)
const isLoggedIn = ref(false)

const route = useRoute()
const router = useRouter()

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function maybeCloseMenu() {
  if (window.innerWidth < 1024) {
    isMenuOpen.value = false
  }
}

function login() {
  isLoggedIn.value = true
}

function logout() {
  isLoggedIn.value = false
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>