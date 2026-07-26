<template>
  <div class="max-w-2xl mx-auto space-y-6 animate-pop-in">
    <!-- Header Title -->
    <div>
      <h2 class="text-3xl font-extrabold tracking-tight">Trainer Settings</h2>
      <p class="text-slate-500 dark:text-slate-400 text-sm mt-1">Configure your personalized vocabulary learning configurations.</p>
    </div>

    <!-- Theme Toggles -->
    <div class="card-duo space-y-4">
      <h3 class="font-extrabold text-lg tracking-tight">Appearance</h3>
      
      <div class="flex items-center justify-between">
        <div>
          <span class="font-bold block text-sm">Dark Theme Mode</span>
          <span class="text-xs text-slate-400">Reduce glare and optimize battery consumption.</span>
        </div>
        <button 
          @click="vocabStore.toggleTheme"
          class="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 transition-colors border"
        >
          <SunIcon v-if="vocabStore.darkMode" class="w-5 h-5 text-amber-400" />
          <MoonIcon v-else class="w-5 h-5 text-slate-600" />
        </button>
      </div>
    </div>

    <!-- Audio Speech Pronunciation Systems -->
    <div class="card-duo space-y-4">
      <h3 class="font-extrabold text-lg tracking-tight">Text to Speech</h3>
      
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <span class="font-bold block text-sm">Audio Engine Status</span>
            <span class="text-xs text-slate-400">Web Speech API synthesizers.</span>
          </div>
          <span class="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-brand text-xs font-bold rounded-full uppercase">
            Active
          </span>
        </div>

        <button 
          @click="vocabStore.speakWord('Welcome to the English Vocabulary Trainer!')" 
          class="btn-duo-outline w-full py-2.5 text-xs"
        >
          Test Audio Speech Output
        </button>
      </div>
    </div>

    <!-- System statistics reset options -->
    <div class="card-duo space-y-4 border-red-200 dark:border-red-900/60 border-b-4">
      <h3 class="font-extrabold text-lg tracking-tight text-red-500">Danger Zone</h3>
      
      <div class="flex items-center justify-between">
        <div>
          <span class="font-bold block text-sm text-slate-800 dark:text-red-300">Reset All Statistics</span>
          <span class="text-xs text-slate-400">Clears streaks, accuracies, and resets vocab mastery level to zero.</span>
        </div>
        <button @click="resetStats" class="btn-duo-outline text-red-500 border-red-200 hover:bg-red-50 dark:border-red-900/60 dark:hover:bg-red-950/20 py-2 px-4 text-xs font-bold">
          Clear Progress
        </button>
      </div>
    </div>

    <!-- App Info Footer -->
    <div class="text-center text-xs text-slate-400 dark:text-slate-500 font-semibold space-y-1 py-4">
      <p>English Vocabulary Trainer v1.0.0</p>
      <p>Offline SQLite database storage powered by Prisma ORM.</p>
    </div>
  </div>
</template>

<script setup>
import { useVocabStore } from '../stores/vocabStore';
import { SunIcon, MoonIcon } from '@heroicons/vue/24/outline';

const vocabStore = useVocabStore();

const resetStats = async () => {
  if (confirm("Are you absolutely sure you want to reset all learning progress statistics?")) {
    await vocabStore.resetStatistics();
  }
};
</script>
