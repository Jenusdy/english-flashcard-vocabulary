<template>
  <div class="space-y-8 animate-pop-in">
    <!-- Header Hero Banner -->
    <div class="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700 text-white rounded-3xl p-6 md:p-10 shadow-lg border-b-4 border-emerald-700">
      <div class="relative z-10 max-w-2xl">
        <div class="inline-flex items-center space-x-2 bg-emerald-400/20 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-300/30">
          <SparklesIcon class="w-4 h-4" />
          <span>Learn Vocabulary Fast</span>
        </div>
        <h2 class="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Master English Vocabulary</h2>
        <p class="text-emerald-50 dark:text-emerald-100 text-base md:text-lg mb-6 leading-relaxed">
          Memorize vocabulary easily with spaced repetition, multiple choice quizzes, typing practices, and virtual flashcards. Offline-ready and built to last.
        </p>
        <div class="flex flex-wrap gap-3">
          <button @click="showSetupModal = true" class="btn-duo-primary bg-amber-500 hover:bg-amber-400 border-amber-600">
            Start Learning
          </button>
          <router-link to="/list" class="btn-duo-outline text-white border-white/20 bg-white/10 hover:bg-white/20 hover:text-white">
            Browse Words
          </router-link>
        </div>
      </div>
      <!-- Background Illustration Art Decorator -->
      <div class="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-12 translate-y-12">
        <BookOpenIcon class="w-96 h-96" />
      </div>
    </div>

    <!-- Quick Statistics Widgets Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="card-duo flex items-center space-x-4">
        <div class="p-3 bg-emerald-100 dark:bg-emerald-950/50 rounded-2xl text-emerald-600 dark:text-emerald-400">
          <BookOpenIcon class="w-7 h-7" />
        </div>
        <div>
          <div class="text-2xl font-extrabold">{{ vocabStore.statistics.stats.wordsLearned }}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Words Practiced</div>
        </div>
      </div>

      <div class="card-duo flex items-center space-x-4">
        <div class="p-3 bg-blue-100 dark:bg-blue-950/50 rounded-2xl text-blue-600 dark:text-blue-400">
          <CheckCircleIcon class="w-7 h-7" />
        </div>
        <div>
          <div class="text-2xl font-extrabold">{{ vocabStore.statistics.masteredWords }}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Mastered (3+ Right)</div>
        </div>
      </div>

      <div class="card-duo flex items-center space-x-4">
        <div class="p-3 bg-amber-100 dark:bg-amber-950/50 rounded-2xl text-amber-600 dark:text-amber-400">
          <FireIcon class="w-7 h-7 animate-pulse" />
        </div>
        <div>
          <div class="text-2xl font-extrabold">{{ vocabStore.statistics.stats.currentStreak }}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Current Streak</div>
        </div>
      </div>

      <div class="card-duo flex items-center space-x-4">
        <div class="p-3 bg-indigo-100 dark:bg-indigo-950/50 rounded-2xl text-indigo-600 dark:text-indigo-400">
          <TrophyIcon class="w-7 h-7" />
        </div>
        <div>
          <div class="text-2xl font-extrabold">{{ vocabStore.statistics.stats.longestStreak }}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Longest Streak</div>
        </div>
      </div>
    </div>

    <!-- Main Dashboard Section Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Spaced Repetition & Target Practice Review Deck -->
      <div class="card-duo lg:col-span-2 space-y-6">
        <div class="flex items-center justify-between">
          <h3 class="font-extrabold text-xl tracking-tight">Practice Center</h3>
          <SparklesIcon class="w-5 h-5 text-amber-500" />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Standard Challenge Card -->
          <div class="border-2 border-slate-100 dark:border-slate-700/60 p-5 rounded-2xl hover:border-brand/40 transition-colors flex flex-col justify-between">
            <div>
              <div class="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">Standard Challenge</div>
              <p class="text-xs text-slate-500 dark:text-slate-400 mb-4">Practice randomized words from all categories and difficulties.</p>
            </div>
            <button @click="openPracticeMode('all')" class="btn-duo-primary w-full py-2.5">Start Session</button>
          </div>

          <!-- Wrong Answer Review Card -->
          <div class="border-2 border-slate-100 dark:border-slate-700/60 p-5 rounded-2xl hover:border-red-500/40 transition-colors flex flex-col justify-between">
            <div>
              <div class="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">Mistakes Review</div>
              <p class="text-xs text-slate-500 dark:text-slate-400 mb-4">Re-evaluate words that you previously guessed incorrectly.</p>
            </div>
            <button @click="openPracticeMode('wrong_review')" class="btn-duo-outline hover:bg-red-50 dark:hover:bg-red-950/20 border-red-200 dark:border-red-900 text-red-500 dark:text-red-400 w-full py-2.5">
              Review Errors
            </button>
          </div>
        </div>

        <!-- System Extensibility Highlights / Daily Goals -->
        <div class="bg-indigo-50 dark:bg-indigo-950/20 rounded-2xl p-5 border border-indigo-100 dark:border-indigo-900/40 flex items-center space-x-4">
          <div class="p-3 bg-indigo-100 dark:bg-indigo-950 rounded-2xl text-indigo-600 dark:text-indigo-400">
            <CalendarIcon class="w-6 h-6" />
          </div>
          <div>
            <div class="font-bold text-slate-800 dark:text-indigo-300">Spaced Repetition System</div>
            <p class="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Mastery statuses are updated automatically as you review. Practice daily to avoid streak resetting.
            </p>
          </div>
        </div>
      </div>

      <!-- Quick Categories Navigation Widget -->
      <div class="card-duo space-y-6">
        <h3 class="font-extrabold text-xl tracking-tight">Popular Categories</h3>
        
        <div class="space-y-3">
          <button 
            v-for="cat in popularCategories" 
            :key="cat"
            @click="startCategoryPractice(cat)"
            class="w-full flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-700/30 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 rounded-xl transition-all border border-slate-100 dark:border-slate-700 text-left font-bold text-sm"
          >
            <span>{{ cat }}</span>
            <ChevronRightIcon class="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>

    </div>

    <!-- Practice Configuration Modal Setup Dialog -->
    <div v-if="showSetupModal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full p-6 space-y-6 animate-pop-in border border-slate-200 dark:border-slate-700 shadow-2xl">
        <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
          <h3 class="text-xl font-extrabold">Quiz Setup</h3>
          <button @click="showSetupModal = false" class="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500">
            <XMarkIcon class="w-6 h-6" />
          </button>
        </div>

        <div class="space-y-4">
          <!-- Item Count Selection -->
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-wider text-slate-400">Number of Words</label>
            <div class="grid grid-cols-3 gap-2">
              <button 
                v-for="qty in [10, 20, 50]" 
                :key="qty"
                @click="practiceLimit = qty"
                class="py-2.5 rounded-xl font-bold border-2 text-sm transition-all"
                :class="practiceLimit === qty 
                  ? 'border-brand text-brand bg-emerald-50 dark:bg-emerald-950/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'"
              >
                {{ qty }} Words
              </button>
            </div>
          </div>

          <!-- Category Selection -->
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-wider text-slate-400">Category Filter</label>
            <select 
              v-model="practiceCategory"
              class="w-full bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand"
            >
              <option value="">All Categories</option>
              <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </div>

          <!-- Difficulty selection -->
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-wider text-slate-400">Difficulty</label>
            <select 
              v-model="practiceDifficulty"
              class="w-full bg-slate-50 dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand"
            >
              <option value="">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <!-- Mode choice -->
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-wider text-slate-400">Practice Mode</label>
            <div class="grid grid-cols-3 gap-2">
              <button 
                v-for="mode in modes" 
                :key="mode.value"
                @click="practiceMode = mode.value"
                class="py-2.5 rounded-xl font-bold border-2 text-xs transition-all"
                :class="practiceMode === mode.value 
                  ? 'border-brand text-brand bg-emerald-50 dark:bg-emerald-950/20' 
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'"
              >
                {{ mode.name }}
              </button>
            </div>
          </div>
        </div>

        <button @click="launchPractice" class="btn-duo-primary w-full py-3.5 text-base">
          Launch Practice
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useVocabStore } from '../stores/vocabStore';
import { 
  SparklesIcon, 
  BookOpenIcon, 
  CheckCircleIcon, 
  FireIcon, 
  TrophyIcon, 
  CalendarIcon,
  ChevronRightIcon,
  XMarkIcon
} from '@heroicons/vue/24/outline';

const router = useRouter();
const vocabStore = useVocabStore();

const showSetupModal = ref(false);
const practiceLimit = ref(10);
const practiceCategory = ref('');
const practiceDifficulty = ref('');
const practiceMode = ref('all'); // all = randomized mix, multiple_choice, type

const popularCategories = ["Daily Conversation", "Business", "Technology", "IELTS"];
const categories = ["Daily Conversation", "Food", "Travel", "Business", "Technology", "Academic", "IELTS", "TOEFL"];

const modes = [
  { name: 'Mixed', value: 'all' },
  { name: 'Multiple Choice', value: 'multiple_choice' },
  { name: 'Write Meaning', value: 'type' }
];

const openPracticeMode = (modeType) => {
  if (modeType === 'wrong_review') {
    vocabStore.startPractice({ wrongOnly: true, limit: 10, mode: 'type' }).then(() => {
      router.push('/practice');
    });
  } else {
    showSetupModal.value = true;
  }
};

const startCategoryPractice = (cat) => {
  vocabStore.startPractice({ category: cat, limit: 10, mode: 'all' }).then(() => {
    router.push('/practice');
  });
};

const launchPractice = () => {
  vocabStore.startPractice({
    limit: practiceLimit.value,
    category: practiceCategory.value,
    difficulty: practiceDifficulty.value,
    mode: practiceMode.value
  }).then(() => {
    router.push('/practice');
  });
};

onMounted(() => {
  vocabStore.fetchStatistics();
});
</script>
