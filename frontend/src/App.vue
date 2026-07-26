<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col md:flex-row transition-colors duration-200">
    <!-- Responsive Navigation Sidebar / Bottom Bar -->
    <nav class="md:w-64 bg-white dark:bg-slate-800 border-r md:border-b-0 border-b border-slate-200 dark:border-slate-700 flex flex-row md:flex-col justify-between items-center md:items-stretch p-4 md:py-6 sticky top-0 md:h-screen z-30">
      
      <!-- Logo Header -->
      <div class="hidden md:flex items-center space-x-3 px-4 mb-8">
        <div class="bg-brand text-white p-2.5 rounded-2xl shadow-md flex items-center justify-center transform hover:rotate-12 transition-transform duration-200">
          <BookOpenIcon class="w-6 h-6" />
        </div>
        <div>
          <h1 class="font-extrabold text-xl tracking-tight text-slate-800 dark:text-white leading-none">English</h1>
          <span class="text-xs font-semibold text-brand tracking-widest uppercase">Trainer</span>
        </div>
      </div>

      <!-- Navigation Links -->
      <div class="flex flex-row md:flex-col space-x-2 md:space-x-0 md:space-y-1.5 flex-1 justify-around md:justify-start w-full overflow-x-auto md:overflow-visible no-scrollbar">
        <router-link 
          v-for="item in navItems" 
          :key="item.path" 
          :to="item.path"
          class="flex items-center space-x-3 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all duration-150 select-none group"
          :class="isActive(item.path) 
            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-brand border-2 border-emerald-500/20 shadow-sm' 
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'"
        >
          <component 
            :is="item.icon" 
            class="w-5 h-5 transition-transform duration-200" 
            :class="isActive(item.path) ? 'text-brand scale-110' : 'text-slate-400 group-hover:scale-105'" 
          />
          <span class="hidden md:inline">{{ item.name }}</span>
        </router-link>
      </div>

      <!-- Dark Mode Theme Toggle and Profile Details -->
      <div class="flex md:flex-col items-center md:items-stretch space-x-3 md:space-x-0 md:mt-auto pt-0 md:pt-6 md:border-t border-slate-200 dark:border-slate-700">
        <button 
          @click="vocabStore.toggleTheme" 
          class="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 transition-all flex items-center justify-center border border-slate-200 dark:border-slate-600 shadow-sm"
          title="Toggle Theme"
        >
          <SunIcon v-if="vocabStore.darkMode" class="w-5 h-5 text-amber-400" />
          <MoonIcon v-else class="w-5 h-5 text-slate-600" />
        </button>
      </div>

    </nav>

    <!-- Main Container Content -->
    <main class="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full overflow-y-auto min-h-[calc(100vh-80px)] md:min-h-screen">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useVocabStore } from './stores/vocabStore';
import { 
  BookOpenIcon, 
  PlayIcon, 
  BookmarkIcon, 
  ChartBarIcon, 
  ListBulletIcon, 
  Cog6ToothIcon, 
  UserGroupIcon,
  SunIcon,
  MoonIcon,
  SparklesIcon
} from '@heroicons/vue/24/outline';

const route = useRoute();
const vocabStore = useVocabStore();

const navItems = [
  { name: 'Home', path: '/', icon: BookOpenIcon },
  { name: 'Practice', path: '/practice', icon: PlayIcon },
  { name: 'Flashcard', path: '/flashcard', icon: SparklesIcon },
  { name: 'Statistics', path: '/statistics', icon: ChartBarIcon },
  { name: 'Favorites', path: '/favorites', icon: BookmarkIcon },
  { name: 'Vocab List', path: '/list', icon: ListBulletIcon },
  { name: 'Admin', path: '/admin', icon: UserGroupIcon },
  { name: 'Settings', path: '/settings', icon: Cog6ToothIcon }
];

const isActive = (path) => {
  if (path === '/') {
    return route.path === '/';
  }
  return route.path.startsWith(path);
};

onMounted(() => {
  vocabStore.applyTheme();
  vocabStore.fetchStatistics();
});
</script>

<style>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Route transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
