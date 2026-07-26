<template>
  <div class="space-y-6 animate-pop-in">
    <!-- Header Title -->
    <div>
      <h2 class="text-3xl font-extrabold tracking-tight">Vocabulary Library</h2>
      <p class="text-slate-500 dark:text-slate-400 text-sm mt-1">Search, filter, and inspect detailed translation dictionary records.</p>
    </div>

    <!-- Filter Control Board -->
    <div class="card-duo space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
        <!-- Search -->
        <div class="relative md:col-span-2">
          <input 
            v-model="filters.search"
            type="text"
            placeholder="Search word or meaning..."
            class="w-full bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand"
            @input="handleFilterChange"
          />
        </div>

        <!-- Part Of Speech -->
        <select 
          v-model="filters.partOfSpeech"
          class="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand"
          @change="handleFilterChange"
        >
          <option value="">All Parts of Speech</option>
          <option value="Noun">Noun</option>
          <option value="Verb">Verb</option>
          <option value="Adjective">Adjective</option>
        </select>

        <!-- Difficulty -->
        <select 
          v-model="filters.difficulty"
          class="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand"
          @change="handleFilterChange"
        >
          <option value="">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
        <!-- Category -->
        <select 
          v-model="filters.category"
          class="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand"
          @change="handleFilterChange"
        >
          <option value="">All Categories</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>

        <!-- Mastery Status -->
        <select 
          v-model="filters.mastered"
          class="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand"
          @change="handleFilterChange"
        >
          <option value="">All Mastery Statuses</option>
          <option value="true">Mastered Only</option>
          <option value="false">Not Mastered Only</option>
        </select>

        <!-- Favorite status -->
        <select 
          v-model="filters.favorite"
          class="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand"
          @change="handleFilterChange"
        >
          <option value="">All Bookmarks</option>
          <option value="true">Bookmarks Only</option>
        </select>

        <!-- Reset Button -->
        <button 
          @click="resetFilters" 
          class="btn-duo-outline py-2 text-sm"
        >
          Reset Filters
        </button>
      </div>
    </div>

    <!-- Loading spinner -->
    <div v-if="vocabStore.loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin"></div>
    </div>

    <!-- Empty List View -->
    <div v-else-if="!vocabStore.vocabularies.length" class="card-duo text-center py-16 text-slate-500 font-bold text-lg">
      No vocabulary matching selected filter criteria.
    </div>

    <!-- Responsive Cards Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div 
        v-for="word in vocabStore.vocabularies" 
        :key="word.id"
        @click="showDetail(word)"
        class="card-duo cursor-pointer hover:border-brand-light dark:hover:border-slate-500 flex flex-col justify-between"
      >
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="bg-slate-100 dark:bg-slate-700 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-wide">
              {{ word.partOfSpeech }}
            </span>
            <button 
              @click.stop="vocabStore.toggleFavorite(word.id)"
              class="p-1 rounded text-slate-300 hover:text-amber-500 transition-colors"
            >
              <StarIconFilled v-if="word.favorite" class="w-5 h-5 text-amber-500" />
              <StarIconOutline v-else class="w-5 h-5 text-slate-300 hover:text-amber-500" />
            </button>
          </div>

          <div class="flex items-center justify-between">
            <h3 class="text-xl font-extrabold">{{ word.word }}</h3>
            <button 
              @click.stop="vocabStore.speakWord(word.word)"
              class="p-1.5 rounded-full bg-slate-50 dark:bg-slate-700/60 hover:bg-emerald-50 text-slate-500 hover:text-brand"
            >
              <SpeakerWaveIcon class="w-4 h-4" />
            </button>
          </div>

          <p class="text-sm font-bold text-emerald-600 dark:text-emerald-400">
            {{ word.meaning }}
          </p>
        </div>

        <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
          <span>{{ word.category }}</span>
          <span 
            class="px-2 py-0.5 rounded"
            :class="getDifficultyClass(word.difficulty)"
          >
            {{ word.difficulty }}
          </span>
        </div>
      </div>
    </div>

    <!-- Word Detail Modal Panel -->
    <div v-if="selectedWord" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 animate-pop-in border border-slate-200 dark:border-slate-700 shadow-2xl relative">
        <button 
          @click="selectedWord = null" 
          class="absolute right-4 top-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500"
        >
          <XMarkIcon class="w-6 h-6" />
        </button>

        <div class="space-y-4">
          <div class="flex items-center space-x-2">
            <span class="bg-brand/10 text-brand text-xs font-bold px-2.5 py-1 rounded-full uppercase">
              {{ selectedWord.partOfSpeech }}
            </span>
            <span class="bg-slate-100 dark:bg-slate-700 text-xs font-bold px-2.5 py-1 rounded-full uppercase text-slate-500">
              {{ selectedWord.category }}
            </span>
          </div>

          <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <h3 class="text-3xl font-extrabold text-slate-800 dark:text-white flex items-center space-x-2">
              <span>{{ selectedWord.word }}</span>
              <button 
                @click="vocabStore.speakWord(selectedWord.word)"
                class="p-2 bg-emerald-50 dark:bg-slate-700 rounded-full text-brand"
              >
                <SpeakerWaveIcon class="w-4 h-4" />
              </button>
            </h3>
            <span v-if="selectedWord.pronunciation" class="text-sm font-mono text-slate-400">
              {{ selectedWord.pronunciation }}
            </span>
          </div>

          <!-- Meaning -->
          <div class="space-y-1">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Meaning (Indonesian)</span>
            <p class="text-lg font-bold text-emerald-600 dark:text-emerald-400">{{ selectedWord.meaning }}</p>
          </div>

          <!-- Verb conjugation fields -->
          <div v-if="selectedWord.partOfSpeech === 'Verb' && (selectedWord.v1 || selectedWord.v2 || selectedWord.v3)" class="space-y-1.5">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verb Conjugations</span>
            <div class="grid grid-cols-3 gap-2 text-center bg-slate-50 dark:bg-slate-900/60 p-3 rounded-2xl">
              <div>
                <span class="text-[10px] font-semibold text-slate-400 uppercase">V1</span>
                <p class="font-bold text-sm">{{ selectedWord.v1 || '-' }}</p>
              </div>
              <div>
                <span class="text-[10px] font-semibold text-slate-400 uppercase">V2</span>
                <p class="font-bold text-sm">{{ selectedWord.v2 || '-' }}</p>
              </div>
              <div>
                <span class="text-[10px] font-semibold text-slate-400 uppercase">V3</span>
                <p class="font-bold text-sm">{{ selectedWord.v3 || '-' }}</p>
              </div>
            </div>
          </div>

          <!-- Example sentence -->
          <div class="space-y-1.5" v-if="selectedWord.sentence">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Example Context</span>
            <div class="bg-slate-50 dark:bg-slate-900/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
              <p class="font-bold text-slate-800 dark:text-slate-200">"{{ selectedWord.sentence }}"</p>
              <p v-if="selectedWord.sentenceTranslation" class="text-xs text-slate-500 mt-1 italic">"{{ selectedWord.sentenceTranslation }}"</p>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4 text-xs font-semibold pt-2 text-slate-400">
            <div>Difficulty: <span class="text-slate-800 dark:text-slate-200 uppercase font-bold">{{ selectedWord.difficulty }}</span></div>
            <div>Times Practiced: <span class="text-slate-800 dark:text-slate-200 font-bold">{{ selectedWord.timesPracticed }}</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useVocabStore } from '../stores/vocabStore';
import { SpeakerWaveIcon, XMarkIcon } from '@heroicons/vue/24/outline';
import { StarIcon as StarIconFilled } from '@heroicons/vue/24/solid';
import { StarIcon as StarIconOutline } from '@heroicons/vue/24/outline';

const vocabStore = useVocabStore();

const categories = ["Daily Conversation", "Food", "Travel", "Business", "Technology", "Academic", "IELTS", "TOEFL"];

const filters = ref({
  search: '',
  partOfSpeech: '',
  difficulty: '',
  category: '',
  mastered: '',
  favorite: ''
});

const selectedWord = ref(null);

const handleFilterChange = () => {
  vocabStore.fetchVocabularies(filters.value);
};

const resetFilters = () => {
  filters.value = {
    search: '',
    partOfSpeech: '',
    difficulty: '',
    category: '',
    mastered: '',
    favorite: ''
  };
  handleFilterChange();
};

const showDetail = (word) => {
  selectedWord.value = word;
};

const getDifficultyClass = (diff) => {
  if (diff === 'Easy') return 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400';
  if (diff === 'Medium') return 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400';
  return 'bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400';
};

onMounted(() => {
  vocabStore.fetchVocabularies();
});
</script>
