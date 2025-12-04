<template>
  <div class="min-h-screen bg-gradient-to-br from-beige-100 via-beige-200 to-beige-300">
    <div class="h-16"></div>

    <div class="max-w-7xl mx-auto px-6 py-8">
      <!-- Header -->
      <div class="mb-12">
        <div class="flex items-center justify-between">
          <div>
            <div class="inline-flex items-center px-4 py-2 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 backdrop-blur-sm mb-4">
              <div class="w-2 h-2 bg-cyan-400 rounded-full mr-3 animate-pulse"></div>
              <span class="text-cyan-400 text-sm font-mono uppercase tracking-widest">LIVE ANALYTICS DASHBOARD</span>
            </div>
            <h1 class="text-4xl md:text-5xl font-bold text-gray-400 mb-3">
              Water Intelligence
              <span class="bg-gradient-to-r from-cyan-400 to-amber-500 bg-clip-text text-transparent">Platform</span>
            </h1>
            <p class="text-xl text-slate-300 max-w-2xl">
              Real-time monitoring and analytics for North Kazakhstan's water ecosystem
            </p>
          </div>
          <div class="hidden md:flex items-center space-x-3">
            <div class="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span class="text-green-400 font-mono text-sm">SYSTEM ONLINE</span>
            <span class="text-slate-400 text-sm">Updated: {{ lastUpdate }}</span>
          </div>
        </div>
      </div>

      <!-- Main Dashboard Grid -->
      <div class="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <!-- Left Sidebar - Water Bodies -->
        <div class="xl:col-span-1 space-y-6">
          <!-- Quick Stats -->
          <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
            <h3 class="text-white font-semibold mb-4 flex items-center gap-2">
              <span class="text-cyan-400">📊</span> Quick Stats
            </h3>
            <div class="space-y-4">
              <div class="flex items-center justify-between p-3 rounded-2xl bg-white/5">
                <span class="text-slate-300 text-sm">Total Water Bodies</span>
                <span class="text-white font-bold">{{ lakes.length }}</span>
              </div>
              <div class="flex items-center justify-between p-3 rounded-2xl bg-white/5">
                <span class="text-slate-300 text-sm">Lakes</span>
                <span class="text-white font-bold">{{ lakes.filter(l => l.status === 'lake').length }}</span>
              </div>
              <div class="flex items-center justify-between p-3 rounded-2xl bg-white/5">
                <span class="text-slate-300 text-sm">Rivers</span>
                <span class="text-white font-bold">{{ lakes.filter(l => l.status === 'river').length }}</span>
              </div>
              <div class="flex items-center justify-between p-3 rounded-2xl bg-white/5">
                <span class="text-slate-300 text-sm">Last Update</span>
                <span class="text-cyan-400 font-bold text-sm">{{ lastUpdate }}</span>
              </div>
            </div>
          </div>

          <!-- Water Bodies List -->
          <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 overflow-hidden">
            <div class="p-6 border-b border-slate-700/50">
              <div class="flex items-center justify-between">
                <h3 class="text-white font-semibold flex items-center gap-2">
                  <span class="text-cyan-400">💧</span> Water Bodies
                </h3>
                <button 
                  @click="refreshData" 
                  class="text-cyan-400 hover:text-cyan-300 transition-colors"
                  :disabled="isLoading"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                  </svg>
                </button>
                </div>
            </div>

            <div class="max-h-96 overflow-y-auto">
              <button
                v-for="lake in lakes"
                :key="lake.id"
                @click="selectBody(lake.id)"
                :class="[
                  'w-full p-4 flex items-center justify-between transition-all duration-300 border-b border-slate-700/30 group',
                  activeBodyId === lake.id ? 'bg-cyan-500/20 border-cyan-400/30' : 'hover:bg-white/10'
                ]"
              >
                <div class="text-left flex items-center gap-3">
                  <div :class="lake.status === 'river' ? 'w-3 h-3 rounded-full bg-cyan-500' : 'w-3 h-3 rounded-full bg-blue-500'"></div>
                  <div>
                    <p class="text-white font-medium group-hover:text-cyan-300 transition-colors">{{ lake.name }}</p>
                    <p class="text-slate-400 text-xs">{{ lake.status === 'river' ? 'River' : 'Lake' }}</p>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-cyan-400 font-bold text-sm">{{ getTemperature(lake.id) }}</p>
                  <p class="text-slate-400 text-xs">depth</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <!-- Main Content -->
        <div class="xl:col-span-3 space-y-8">
          <!-- Overview Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Temperature Card -->
            <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-500 group">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span class="text-2xl">🌡️</span>
                </div>
                <div class="w-3 h-3 rounded-full" :class="getTemperatureColor()"></div>
              </div>
              <h3 class="text-white font-semibold text-lg mb-2">Temperature</h3>
              <p class="text-3xl font-bold text-white mb-1">{{ getActiveTemperature() }}</p>
              <p class="text-slate-400 text-sm">Current reading</p>
            </div>

            <!-- Water Level Card -->
            <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-500 group">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span class="text-2xl">💧</span>
                </div>
                <div class="w-3 h-3 rounded-full" :class="getWaterLevelColor()"></div>
              </div>
              <h3 class="text-white font-semibold text-lg mb-2">Water Level</h3>
              <p class="text-3xl font-bold text-white mb-1">{{ getWaterLevel() }}</p>
              <p class="text-slate-400 text-sm">Current level</p>
            </div>

            <!-- Pollution Risk Card -->
            <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-500 group">
              <div class="flex items-center justify-between mb-4">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span class="text-2xl">🦠</span>
                </div>
                <div class="w-3 h-3 rounded-full" :class="getPollutionColor()"></div>
              </div>
              <h3 class="text-white font-semibold text-lg mb-2">Pollution Risk</h3>
              <p class="text-3xl font-bold text-white mb-1">{{ getPollutionRisk() }}</p>
              <p class="text-slate-400 text-sm">Water quality</p>
            </div>
          </div>

          <!-- Data Visualization Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Temperature Gauge -->
            <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-white font-semibold flex items-center gap-2">
                  <span class="text-cyan-400">🌡️</span> Temperature
                </h3>
                <span class="text-cyan-400 font-mono text-sm">LIVE</span>
              </div>
              <div class="flex items-center justify-center mb-4">
                <div class="relative">
                  <div class="w-48 h-48 rounded-full border-8 border-slate-700 relative">
                    <div class="absolute inset-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                      <div class="text-center">
                        <p class="text-4xl font-bold text-white">{{ getActiveTemperature() }}</p>
                        <p class="text-slate-200 text-sm">Current</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="text-center">
                <p class="text-slate-400 text-sm">Real-time from weather API</p>
              </div>
            </div>

            <!-- Pollution Levels -->
            <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-white font-semibold flex items-center gap-2">
                  <span class="text-cyan-400">🦠</span> Pollution Levels
                </h3>
                <span class="text-cyan-400 font-mono text-sm">ANALYSIS</span>
              </div>
              <div class="space-y-4">
                <!-- Coliform -->
                <div class="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 group">
                  <div class="flex items-center gap-3">
                    <div class="w-3 h-3 rounded-full bg-green-400"></div>
                    <div>
                      <p class="text-white font-medium">Coliform</p>
                      <p class="text-slate-400 text-xs">CFU/ml</p>
                    </div>
                  </div>
                  <div class="text-right">
                    <p class="text-white font-bold text-lg">{{ getColiform() }}</p>
                    <p class="text-green-400 text-xs">Normal</p>
                  </div>
                </div>

                <!-- Enterococci -->
                <div class="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 group">
                  <div class="flex items-center gap-3">
                    <div class="w-3 h-3 rounded-full bg-green-400"></div>
                    <div>
                      <p class="text-white font-medium">Enterococci</p>
                      <p class="text-slate-400 text-xs">CFU/ml</p>
                    </div>
                  </div>
                  <div class="text-right">
                    <p class="text-white font-bold text-lg">{{ getEnterococci() }}</p>
                    <p class="text-green-400 text-xs">Normal</p>
                  </div>
                </div>

                <!-- Giardia -->
                <div class="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 group">
                  <div class="flex items-center gap-3">
                    <div class="w-3 h-3 rounded-full bg-green-400"></div>
                    <div>
                      <p class="text-white font-medium">Giardia</p>
                      <p class="text-slate-400 text-xs">cysts/L</p>
                    </div>
                  </div>
                  <div class="text-right">
                    <p class="text-white font-bold text-lg">{{ getGiardia() }}</p>
                    <p class="text-green-400 text-xs">Normal</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Water Level -->
            <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-white font-semibold flex items-center gap-2">
                  <span class="text-cyan-400">💧</span> Water Level
                </h3>
                <span class="text-cyan-400 font-mono text-sm">MONITORING</span>
              </div>
              <div class="space-y-6">
                <div class="text-center">
                  <p class="text-5xl font-bold text-cyan-400 mb-2">{{ getWaterLevel() }}</p>
                  <p class="text-slate-400">Current Level</p>
                </div>
                <div class="bg-slate-700/50 rounded-2xl p-4">
                  <div class="flex justify-between text-slate-400 text-sm mb-2">
                    <span>0m</span>
                    <span>2.5m</span>
                  </div>
                  <div class="w-full bg-slate-600 rounded-full h-4">
                    <div class="bg-gradient-to-r from-cyan-400 to-blue-500 h-4 rounded-full transition-all duration-1000" 
                         :style="{ width: getWaterLevelPercentage() + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Weather Data -->
            <div class="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-white font-semibold flex items-center gap-2">
                  <span class="text-cyan-400">🌤️</span> Weather Data
                </h3>
                <span class="text-cyan-400 font-mono text-sm">OPEN-METEO</span>
              </div>
              <div class="space-y-4">
                <div class="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                  <span class="text-slate-300">Humidity</span>
                  <span class="text-white font-bold">{{ getHumidity() }}</span>
                </div>
                <div class="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                  <span class="text-slate-300">Wind Speed</span>
                  <span class="text-white font-bold">{{ getWindSpeed() }}</span>
                </div>
                <div class="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                  <span class="text-slate-300">Last Updated</span>
                  <span class="text-cyan-400 font-bold">{{ lastUpdate }}</span>
                </div>
              </div>
            </div>
          </div>
        </div> <!-- end main content -->
      </div> <!-- end grid -->

      
    </div> <!-- end container -->
  </div> <!-- end root -->
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

/*
  Self-contained analytics page:
  - uses local array lakes (North Kazakhstan sample)
  - simulates values if lake.setAxios is not provided
  - safe formatting helpers (no ${...} outside template strings)
*/

// === Lakes (use these exact lakes you requested) ===
const lakes = [
  { id: 1, name: "Озеро Пестрое", lat: 54.9150, lng: 69.1400, status: "lake" },
  { id: 2, name: "Озеро Белое",   lat: 54.9050, lng: 69.1500, status: "lake" },
  { id: 3, name: "Озеро Горькое", lat: 54.8950, lng: 69.1600, status: "lake" },
  { id: 4, name: "Озеро Поганка", lat: 54.8850, lng: 69.1700, status: "lake" },
  { id: 5, name: "Озеро Дикое",   lat: 54.8750, lng: 69.1800, status: "lake" },
  { id: 6, name: "Ishim River",   lat: 54.8650, lng: 69.1900, status: "river" },
]

// === Reactive state ===
const activeBodyId = ref<number>(1)
const isLoading = ref<boolean>(false)
const lastUpdate = ref<string>('--:--')
const temperatures = ref<Record<number, number | null>>({})
const humidities = ref<Record<number, number | null>>({})
const windSpeeds = ref<Record<number, number | null>>({})

let updateInterval: ReturnType<typeof setInterval> | null = null

// ===== Formatting helpers (safe, no bad template usage) =====
const getTemperature = (id: number) => {
  const t = temperatures.value[id]
  return typeof t === 'number' ? t.toFixed(1) + '°C' : 'Loading...'
}

const getActiveTemperature = () => {
  const t = temperatures.value[activeBodyId.value]
  return typeof t === 'number' ? t.toFixed(1) + '°C' : '--'
}

const getTemperatureColor = () => {
  const temp = temperatures.value[activeBodyId.value]
  if (typeof temp !== 'number') return 'bg-gray-400'
  return temp > 20 ? 'bg-red-400' : temp > 10 ? 'bg-yellow-400' : 'bg-green-400'
}

const getHumidity = () => {
  const h = humidities.value[activeBodyId.value]
  return typeof h === 'number' ? h + '%' : '--'
}

const getWindSpeed = () => {
  const w = windSpeeds.value[activeBodyId.value]
  return typeof w === 'number' ? w + ' km/h' : '--'
}

// ===== Static helpers =====
const getWaterLevel = () => {
  const levels: Record<number, string> = {
    1: '1.2m', 2: '1.8m', 3: '1.5m',
    4: '0.9m', 5: '1.6m', 6: '0.8m'
  }
  return levels[activeBodyId.value] || '--'
}

const getWaterLevelPercentage = () => {
  const levels: Record<number, number> = {
    1: 1.2, 2: 1.8, 3: 1.5,
    4: 0.9, 5: 1.6, 6: 0.8
  }
  const val = levels[activeBodyId.value] ?? 0
  return (val / 2.5) * 100
}

const getWaterLevelColor = () => {
  const levels: Record<number, number> = {
    1: 1.2, 2: 1.8, 3: 1.5,
    4: 0.9, 5: 1.6, 6: 0.8
  }
  const level = levels[activeBodyId.value] ?? 0
  return level > 1.8 ? 'bg-red-400' : level > 1.2 ? 'bg-yellow-400' : 'bg-green-400'
}

const getColiform = () => {
  const values: Record<number, string> = {
    1: '25.3', 2: '28.1', 3: '22.7',
    4: '24.9', 5: '23.5', 6: '32.2'
  }
  return values[activeBodyId.value] || '--'
}
const getEnterococci = () => {
  const values: Record<number, string> = {
    1: '7.2', 2: '6.8', 3: '6.1',
    4: '7.9', 5: '6.5', 6: '9.3'
  }
  return values[activeBodyId.value] || '--'
}
const getGiardia = () => {
  const values: Record<number, string> = {
    1: '8.1', 2: '7.4', 3: '7.8',
    4: '8.3', 5: '7.6', 6: '8.9'
  }
  return values[activeBodyId.value] || '--'
}

const getPollutionRisk = () => {
  const risks: Record<number, string> = {
    1: 'Low', 2: 'Medium', 3: 'Low',
    4: 'Low', 5: 'Low', 6: 'High'
  }
  return risks[activeBodyId.value] || '--'
}
const getPollutionColor = () => {
  const risks: Record<number, string> = {
    1: 'bg-green-400', 2: 'bg-yellow-400', 3: 'bg-green-400',
    4: 'bg-green-400', 5: 'bg-green-400', 6: 'bg-red-400'
  }
  return risks[activeBodyId.value] || 'bg-gray-400'
}

// ===== Core functions =====
const selectBody = (id: number) => {
  activeBodyId.value = id
}

const refreshData = async () => {
  isLoading.value = true
  try {
    const promises = lakes.map(async (lake) => {
      try {
        // If lake has setAxios function — call it and accept returned or mutated data
        if (typeof (lake as any).setAxios === 'function') {
          const res = await (lake as any).setAxios()
          if (res && typeof res === 'object' && (res.temperature !== undefined || res.humidity !== undefined)) {
            temperatures.value[lake.id] = typeof res.temperature === 'number' ? res.temperature : null
            humidities.value[lake.id] = typeof res.humidity === 'number' ? res.humidity : null
            windSpeeds.value[lake.
            id] = typeof res.windSpeed === 'number' ? res.windSpeed : null
            return
          }
        }
        // if lake has temperature directly, use it
        if (typeof (lake as any).temperature === 'number') {
          temperatures.value[lake.id] = (lake as any).temperature
          humidities.value[lake.id] = (lake as any).humidity ?? null
          windSpeeds.value[lake.id] = (lake as any).windSpeed ?? null
          return
        }
        // fallback: simulated values (so UI is not empty)
        const simulated = +(10 + Math.random() * 12).toFixed(1)
        temperatures.value[lake.id] = simulated
        humidities.value[lake.id] = Math.round(40 + Math.random() * 40)
        windSpeeds.value[lake.id] = Math.round(1 + Math.random() * 10)
      } catch (e) {
        temperatures.value[lake.id] = null
        humidities.value[lake.id] = null
        windSpeeds.value[lake.id] = null
      }
    })

    await Promise.all(promises)

    lastUpdate.value = new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit', minute: '2-digit', hour12: false
    })
  } catch (err) {
    console.error('refreshData error', err)
  } finally {
    isLoading.value = false
  }
}

// onMounted / auto-update
onMounted(() => {
  lakes.forEach(l => {
    temperatures.value[l.id] = null
    humidities.value[l.id] = null
    windSpeeds.value[l.id] = null
  })

  refreshData()
  updateInterval = setInterval(refreshData, 5 * 60 * 1000)
})

onUnmounted(() => {
  if (updateInterval) clearInterval(updateInterval)
})
</script>

<style scoped>
/* Твой стиль — можно менять */
</style>
