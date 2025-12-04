<template>
  <div class="min-h-screen bg-[#f5efe3] p-6">
    <div class="max-w-7xl mx-auto mb-8">
      <h1 class="text-4xl font-bold text-gray-800">
        Interactive <span class="text-amber-600">Water Map</span>
      </h1>
      <p class="text-gray-700 mt-2 max-w-2xl">
        Explore the main water bodies in North Kazakhstan. Click markers to view details.
      </p>
    </div>

    <div class="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-4 gap-8">
      <!-- Sidebar -->
      <aside class="xl:col-span-1 space-y-4">
        <div class="bg-white border border-amber-200 rounded-2xl p-4 shadow-md">
          <h2 class="text-gray-800 font-semibold mb-3">Water Bodies</h2>
          <div class="max-h-[65vh] overflow-y-auto space-y-2">
            <button
              v-for="lake in lakes"
              :key="lake.id"
              @click="zoomToMarker(lake.lat, lake.lng)"
              class="w-full p-3 rounded-xl flex justify-between items-center hover:bg-amber-50 transition"
            >
              <div class="flex items-center gap-3">
                <div
                  :class="lake.status === 'river' ? 'bg-cyan-500' : 'bg-blue-500'"
                  class="w-3 h-3 rounded-full"
                ></div>

                <div>
                  <p class="text-gray-800 font-medium">{{ lake.name }}</p>
                  <p class="text-sm text-gray-500">
                    {{ lake.status === 'river' ? 'River' : 'Lake' }}
                  </p>
                </div>
              </div>

              <p class="text-xs text-gray-600">
                {{ lake.lat.toFixed(4) }}, {{ lake.lng.toFixed(4) }}
              </p>
            </button>
          </div>
        </div>

        <div class="bg-white border border-amber-200 rounded-2xl p-4 shadow-md">
          <h3 class="text-gray-800 font-semibold mb-2">Legend</h3>
          <div class="flex items-center gap-3">
            <div class="w-3 h-3 rounded-full bg-blue-500"></div>
            <span class="text-gray-700 text-sm">Lake</span>
          </div>
          <div class="flex items-center gap-3 mt-2">
            <div class="w-3 h-3 rounded-full bg-cyan-500"></div>
            <span class="text-gray-700 text-sm">River</span>
          </div>
        </div>
      </aside>

      <!-- Map -->
      <section class="xl:col-span-3">
        <div class="relative bg-white border border-amber-200 rounded-2xl p-4 shadow-md">
          <div class="w-full h-[70vh] rounded-xl overflow-hidden">
            <client-only>
              <div v-if="isClient" class="w-full h-full">
                <LMap
                  :zoom="mapZoom"
                  :center="mapCenter"
                  class="w-full h-full"
                  :use-global-leaflet="false"
                >
                  <LTileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                  />
                  <!-- Petropavl marker -->
                  <LMarker :lat-lng="petropavl">
                    <LTooltip permanent direction="top" class="custom-tooltip">
                      Petropavl
                    </LTooltip>
                  </LMarker>

                  <!-- Lakes/Rivers markers -->
                  <LMarker
                    v-for="lake in lakes"
                    :key="lake.id"
                    :lat-lng="[lake.lat, lake.lng]"
                    :icon="createDivIcon(lake.status === 'river' ? '#06b6d4' : '#3b82f6')"
                  >
                    <LTooltip permanent direction="top" class="custom-tooltip">
                      <div class="font-semibold text-sm">{{ lake.name }}</div>
                      <div class="text-xs text-gray-600">{{ lake.status === 'river' ? 'River' : 'Lake' }}</div>
                    </LTooltip>
                    <LPopup>
                      <div style="min-width:180px">
                        <h3 style="margin:0;font-weight:700">{{ lake.name }}</h3>
                        <p style="margin:6px 0 0;color:#555;font-size:13px">
                          Type: {{ lake.status }}
                        </p>
                        <p style="margin:6px 0 0;color:#555;font-size:13px">
                          Lat: {{ lake.lat.toFixed(4) }}, Lng: {{ lake.lng.toFixed(4) }}
                        </p>
                      </div>
                    </LPopup>
                  </LMarker>
                </LMap>
              </div>
            </client-only>
          </div>

          <button
            @click="resetView"
            class="absolute top-4 right-4 px-4 py-2 bg-amber-200 text-amber-800 text-sm rounded-xl border border-amber-300 hover:bg-amber-300 transition"
          >
            Reset View
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as L from 'leaflet'
import { LMap, LTileLayer, LMarker, LTooltip, LPopup } from '@vue-leaflet/vue-leaflet'
import 'leaflet/dist/leaflet.css'

type Lake = { id: number; name: string; lat: number; lng: number; status: 'lake' | 'river' }

// — ТОЛЬКО североказахстанские точки (твои желаемые)
const lakes: Lake[] = [
  { id: 1, name: "Озеро Пестрое", lat: 54.9123, lng: 69.1428, status: "lake" },
  { id: 2, name: "Озеро Белое",   lat: 54.9023, lng: 69.1528, status: "lake" },
  { id: 3, name: "Озеро Горькое", lat: 54.8923, lng: 69.1628, status: "lake" },
  { id: 4, name: "Озеро Поганка", lat: 54.8823, lng: 69.1728, status: "lake" },
  { id: 5, name: "Озеро Дикое",   lat: 54.8723, lng: 69.1828, status: "lake" }
]

// карта центр и масштаб
const mapCenter = ref<[number, number]>([54.88, 69.16])
const mapZoom = ref(11)
const petropavl = ref<[number, number]>([54.88, 69.16])

// рендер только в браузере
const isClient = ref(false)
onMounted(() => {
  isClient.value = true
})

// сброс вида
function resetView() {
  mapCenter.value = [54.88, 69.16]
  mapZoom.value = 11
}

// createDivIcon — возвращает HTML как строку (не JSX)
function createDivIcon(color: string, label = '') {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div style="
        display:flex;
        align-items:center;
        justify-content:center;
        width:28px;
        height:28px;
        border-radius:8px;
        background:${color};
        box-shadow:0 6px 12px rgba(0,0,0,0.15);
        border:1px solid rgba(255,255,255,0.12);
      ">
        ${label 
          ? `<span style="color:white;font-size:12px;font-weight:600">${label}</span>`
          : ''
        }
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -30]
  })
}

// функция зума для списка слева
function zoomToMarker(lat: number, lng: number) {
  mapCenter.value = [lat, lng]
  mapZoom.value = 13
}
</script>

<style scoped>
.custom-tooltip .leaflet-tooltip {
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(203,213,225,0.6);
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(2,6,23,0.12);
  font-size: 0.9rem;
  padding: 6px 8px;
  color: #0f172a;
}

.leaflet-container {
  background: #f0ebe0;
}

.custom-div-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>