<template>
  <div class="space-y-6 animate-pop-in">
    <!-- Header Title -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 class="text-3xl font-extrabold tracking-tight">Bookmarked Vocabulary</h2>
        <p class="text-slate-500 dark:text-slate-400 text-sm mt-1">Review words you've highlighted for custom focused practice sessions.</p>
      </div>
      <button 
        v-if="favorites.length"
        @click="startFavoritesPractice"
        class="btn-duo-primary py-2.5 px-5 text-sm"
      >
        Practice Bookmarks
      </button>
    </div>

    <!-- Empty State -->
    <div v-if="!favorites.length" class="card-duo text-center py-16 space-y-6">
      <div class="mx-auto w-16 h-16 bg-slate-100 dark:bg-slate-700/60 rounded-full flex items-center justify-center text-slate-400">
        <BookmarkIcon class="w-8 h-8" />
      </div>
      <div>
        <h3 class="text-xl font-extrabold mb-1">No bookmarked words yet</h3>
        <p class="text-slate-500 max-w-sm mx-auto text-xs">
          Highlight star icons next to words in the vocabulary list to bookmark them here.
        </p>
      </div>
      <router-link to="/list" class="btn-duo-primary inline-block py-2.5">
        Explore Vocabulary List
      </router-link>
    </div>

    <!-- Favorites Grid Cards -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div 
        v-for="word in favorites" 
        :key="word.id"
        class="card-duo flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
      >
        <!-- Top row card details -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-md text-[10px] font-bold text-slate-500 uppercase">
              {{ word.partOfSpeech }}
            </span>
            <button 
              @click="vocabStore.toggleFavorite(word.id)"
              class="text-amber-500 hover:text-slate-400 transition-colors"
            >
              <StarIconFilled class="w-5 h-5" />
            </button>
          </div>

          <div class="flex items-center justify-between">
            <h3 class="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-white">
              {{ word.word }}
            </h3>
            <button 
              @click="vocabStore.speakWord(word.word)"
              class="p-2 bg-emerald-50 dark:bg-slate-700/80 rounded-full text-brand"
            >
              <SpeakerWaveIcon class="w-4 h-4" />
            </button>
          </div>

          <p class="text-base font-bold text-emerald-600 dark:text-emerald-400">
            {{ word.meaning }}
          </p>

          <p v-if="word.sentence" class="text-xs text-slate-500 dark:text-slate-400 italic">
            "{{ word.sentence }}"
          </p>
        </div>

        <!-- Meta status line footer -->
        <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
          <span>{{ word.category }}</span>
          <span>{{ word.difficulty }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useVocabStore } from '../stores/vocabStore';
import { BookmarkIcon, SpeakerWaveIcon } from '@heroicons/vue/24/outline';
import { StarIcon as StarIconFilled } from '@heroicons/vue/24/solid';

const router = useRouter();
const vocabStore = useVocabStore();

const favorites = computed(() => {
  return vocabStore.vocabularies.filter(v => v.favorite);
});

const startFavoritesPractice = () => {
  vocabStore.startPractice({ favoritesOnly: true, limit: favorites.value.length }).then(() => {
    router.push('/practice');
  });
};

onMounted(() => {
  vocabStore.fetchVocabularies();
});
</script>
