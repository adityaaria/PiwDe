<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronLeft, ChevronRight, LayoutDashboard, Search, Inbox, Calendar, Settings } from 'lucide-vue-next'

defineOptions({ name: 'HeroLayoutDemo' })

const isMounted = ref(false)
const isCollapsed = ref(false)
const activeRailIndex = ref(0)
const activePanelIndex = ref(0)

const railIcons = [LayoutDashboard, Search, Inbox, Calendar, Settings]
let intervalId: number | undefined

const skeletonWidths = ['100%', '85%', '70%', '90%', '60%', '80%', '75%', '55%', '88%']

onMounted(() => {
  // Animasi mount
  setTimeout(() => {
    isMounted.value = true
  }, 100)
  
  // Icon cycling
  intervalId = window.setInterval(() => {
    activeRailIndex.value = (activeRailIndex.value + 1) % railIcons.length
  }, 2000)
})

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

<template>
  <div class="relative w-full max-w-[860px] mx-auto rounded-[var(--radius-xl)] shadow-[0_40px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.05)] bg-[#e4e4e7] overflow-hidden" :class="[isMounted ? 'lp-anim-fade-up lp-delay-5' : 'opacity-0']">
    
    <!-- Window Chrome -->
    <div class="h-[28px] bg-[#dadadd] rounded-t-[12px] flex items-center px-4 relative">
      <div class="flex gap-2">
        <div class="w-[10px] h-[10px] rounded-full bg-[#ff5f57]"></div>
        <div class="w-[10px] h-[10px] rounded-full bg-[#febc2e]"></div>
        <div class="w-[10px] h-[10px] rounded-full bg-[#28c840]"></div>
      </div>
    </div>
    
    <!-- Demo Inner -->
    <div class="flex p-2 gap-2 h-[400px] relative">
      
      <!-- ZONE 1: Rail -->
      <div class="w-[52px] bg-[#1c1c1e] rounded-[10px] flex flex-col items-center py-2.5 gap-1.5 shrink-0 transition-all z-10">
        <div class="w-8 h-8 rounded-lg bg-[#3f3f46] flex items-center justify-center mb-2">
          <div class="w-4 h-4 rounded-sm bg-white/20"></div>
        </div>
        
        <div 
          v-for="(icon, i) in railIcons" 
          :key="i"
          class="w-8 h-8 rounded-md flex items-center justify-center transition-colors"
          :class="activeRailIndex === i ? 'bg-[#3f3f46] text-white' : 'bg-[#27272a] text-white/50'"
        >
          <component :is="icon" class="w-4 h-4" />
        </div>
        
        <div class="flex-1"></div>
        <div class="w-7 h-7 rounded-full bg-[#27272a] border border-white/10"></div>
      </div>
      
      <!-- ZONE 2: Panel -->
      <div 
        class="bg-transparent flex flex-col shrink-0 transition-all duration-200 overflow-hidden"
        :style="{ width: isCollapsed ? '0px' : '200px', opacity: isCollapsed ? 0 : 1, padding: isCollapsed ? '0' : '10px 8px' }"
      >
        <div class="flex items-center justify-between mb-4">
          <span class="text-[11px] font-bold text-[#111827]">Opportunities</span>
        </div>
        
        <div class="text-[9px] uppercase font-semibold text-[#9ca3af] mb-2 px-1">Views</div>
        <div class="flex flex-col gap-0.5">
          <div 
            v-for="(item, i) in ['All Deals', 'My Pipeline', 'Needs Action']" 
            :key="item"
            class="px-2 py-1.5 rounded-md text-[10px] font-medium transition-colors cursor-pointer"
            :class="activePanelIndex === i ? 'bg-[#dcdcde] text-[#111827]' : 'text-[#4b5563] hover:bg-black/5'"
            @click="activePanelIndex = i"
          >
            {{ item }}
          </div>
        </div>
        
        <div class="h-px bg-[#c8c8cc] my-3"></div>
        <div class="text-[9px] uppercase font-semibold text-[#9ca3af] mb-2 px-1">Stages</div>
        <div class="flex flex-col gap-0.5">
          <div 
            v-for="item in ['Lead', 'Qualified', 'Proposal', 'Negotiation']" 
            :key="item"
            class="px-2 py-1.5 rounded-md text-[10px] font-medium text-[#4b5563] hover:bg-black/5 cursor-pointer"
          >
            {{ item }}
          </div>
        </div>
      </div>
      
      <!-- ZONE 3: Content -->
      <div class="flex-1 bg-white rounded-[10px] p-4 flex flex-col shadow-sm relative overflow-hidden transition-all duration-200">
        <!-- Collapse Toggle Button -->
        <button 
          class="absolute top-4 left-4 z-20 w-6 h-6 rounded-md bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
          @click="isCollapsed = !isCollapsed"
        >
          <ChevronRight v-if="isCollapsed" class="w-3.5 h-3.5" />
          <ChevronLeft v-else class="w-3.5 h-3.5" />
        </button>
        
        <div class="text-[11px] font-bold text-[#111827] mb-6 pl-8">Pipeline Dashboard</div>
        
        <div class="flex flex-col gap-3 pl-8">
          <div 
            v-for="(w, i) in skeletonWidths" 
            :key="i"
            class="h-2 bg-[#f3f4f6] rounded-[4px]"
            :style="{ width: w }"
          ></div>
        </div>
      </div>
      
    </div>
    
    <!-- Annotations -->
    <div class="absolute -bottom-4 right-4 flex gap-2" v-if="isMounted">
      <div class="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-medium text-gray-800 shadow-sm border border-gray-200 flex items-center gap-1.5 transform translate-y-8 animate-fade-in-up [animation-delay:600ms] fill-mode-forwards">
        <div class="w-1.5 h-1.5 rounded-full bg-[#1c1c1e]"></div>
        Zone 1 — Rail card
      </div>
      <div class="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-medium text-gray-800 shadow-sm border border-gray-200 flex items-center gap-1.5 transform translate-y-8 animate-fade-in-up [animation-delay:700ms] fill-mode-forwards">
        <div class="w-1.5 h-1.5 rounded-full bg-[#e4e4e7] border border-gray-300"></div>
        Zone 2 — Background
      </div>
      <div class="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-medium text-gray-800 shadow-sm border border-gray-200 flex items-center gap-1.5 transform translate-y-8 animate-fade-in-up [animation-delay:800ms] fill-mode-forwards">
        <div class="w-1.5 h-1.5 rounded-full bg-[#ffffff] border border-gray-300"></div>
        Zone 3 — Content card
      </div>
    </div>
    
  </div>
</template>
