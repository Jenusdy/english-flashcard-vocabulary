<template>
  <div class="max-w-2xl mx-auto space-y-8 animate-pop-in">
    <!-- Queue Empty State -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-20 space-y-4">
      <div class="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin"></div>
      <p class="text-slate-500 font-bold">Configuring flashcard stack...</p>
    </div>

    <div v-else-if="!vocabStore.practiceQueue.length" class="card-duo text-center py-16 space-y-6">
      <div class="mx-auto w-16 h-16 bg-slate-100 dark:bg-slate-700/60 rounded-full flex items-center justify-center text-slate-400">
        <SparklesIcon class="w-8 h-8" />
      </div>
      <div>
        <h3 class="text-2xl font-extrabold mb-2">No flashcards loaded</h3>
        <p class="text-slate-500 max-w-sm mx-auto text-sm">
          Load a fresh practice batch from the Home deck or click below to build one.
        </p>
      </div>
      <button @click="loadDefaultStack" class="btn-duo-primary inline-block">
        Load 10 Flashcards
      </button>
    </div>

    <!-- Active Card Arena -->
    <div v-else class="space-y-6">
      <!-- Header Stack Details -->
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <span class="font-extrabold text-lg">Flashcard Stack</span>
          <span class="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
            {{ currentIndex + 1 }} / {{ vocabStore.practiceQueue.length }}
          </span>
        </div>
        <button 
          @click="vocabStore.toggleFavorite(activeCard.id)"
          class="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-amber-500"
        >
          <StarIconFilled v-if="activeCard.favorite" class="w-6 h-6" />
          <StarIconOutline v-else class="w-6 h-6 text-slate-400 hover:text-amber-500" />
        </button>
      </div>

      <!-- Flip Deck Arena Container -->
      <div 
        @click="isFlipped = !isFlipped"
        class="h-96 w-full cursor-pointer perspective-1000 select-none group relative"
      >
        <!-- Inner Flipper -->
        <div 
          class="w-full h-full duration-500 transform-style-3d relative rounded-3xl border-2 border-b-4 border-slate-200 dark:border-slate-700 shadow-md bg-white dark:bg-slate-800"
          :class="{ 'rotate-y-180': isFlipped }"
        >
          <!-- Front Face -->
          <div class="absolute inset-0 backface-hidden flex flex-col justify-between p-8 text-center bg-white dark:bg-slate-800 rounded-3xl">
            <span class="mx-auto bg-slate-100 dark:bg-slate-700 text-xs font-bold px-3 py-1 rounded-full text-slate-500 tracking-wider uppercase">
              {{ activeCard.partOfSpeech }}
            </span>

            <div class="space-y-4">
              <h2 class="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-800 dark:text-white">
                {{ activeCard.word }}
              </h2>
              <p v-if="activeCard.pronunciation" class="text-slate-400 font-mono text-sm">
                {{ activeCard.pronunciation }}
              </p>
            </div>

            <div class="flex flex-col items-center space-y-2">
              <button 
                @click.stop="vocabStore.speakWord(activeCard.word)"
                class="p-3 bg-emerald-50 dark:bg-slate-700 text-brand rounded-full hover:bg-emerald-100"
              >
                <SpeakerWaveIcon class="w-6 h-6" />
              </button>
              <span class="text-xs text-slate-400 font-semibold tracking-wider uppercase">Click card to reveal meaning</span>
            </div>
          </div>

          <!-- Back Face -->
          <div class="absolute inset-0 backface-hidden rotate-y-180 flex flex-col justify-between p-8 text-center bg-slate-50 dark:bg-slate-900/60 rounded-3xl">
            <span class="mx-auto bg-brand-light/20 text-brand text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">
              Indonesian Translation
            </span>

            <div class="space-y-6">
              <h2 class="text-4xl font-extrabold text-brand tracking-tight">
                {{ activeCard.meaning }}
              </h2>
              
              <!-- Verbs indicator -->
              <div v-if="activeCard.partOfSpeech === 'Verb' && (activeCard.v1 || activeCard.v2 || activeCard.v3)" class="max-w-xs mx-auto grid grid-cols-3 gap-2 bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                <div>
                  <span class="text-[10px] font-bold text-slate-400 uppercase">V1</span>
                  <p class="font-extrabold text-xs text-slate-700 dark:text-slate-200">{{ activeCard.v1 || '-' }}</p>
                </div>
                <div>
                  <span class="text-[10px] font-bold text-slate-400 uppercase">V2</span>
                  <p class="font-extrabold text-xs text-slate-700 dark:text-slate-200">{{ activeCard.v2 || '-' }}</p>
                </div>
                <div>
                  <span class="text-[10px] font-bold text-slate-400 uppercase">V3</span>
                  <p class="font-extrabold text-xs text-slate-700 dark:text-slate-200">{{ activeCard.v3 || '-' }}</p>
                </div>
              </div>

              <!-- Examples -->
              <div class="space-y-1 max-w-md mx-auto">
                <p class="text-sm font-bold text-slate-700 dark:text-slate-200">"{{ activeCard.sentence }}"</p>
                <p class="text-xs text-slate-500 italic">"{{ activeCard.sentenceTranslation }}"</p>
              </div>
            </div>

            <span class="text-xs text-slate-400 font-semibold tracking-wider uppercase">Click to view English vocabulary</span>
          </div>
        </div>
      </div>

      <!-- Navigation Arrows / controls -->
      <div class="flex items-center justify-between gap-4">
        <button 
          @click="prevCard" 
          class="btn-duo-outline flex-1 py-3 text-sm font-bold"
          :disabled="currentIndex === 0"
          :class="{ 'opacity-50 pointer-events-none': currentIndex === 0 }"
        >
          Previous
        </button>

        <div class="flex items-center space-x-2">
          <button 
            @click="markMastery(false)"
            class="p-3 bg-red-50 dark:bg-red-950/20 text-red-500 border border-red-200 dark:border-red-900 rounded-2xl hover:bg-red-100"
            title="Mark as Forgot"
          >
            <XMarkIcon class="w-6 h-6" />
          </button>
          <button 
            @click="markMastery(true)"
            class="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-brand border border-emerald-200 dark:border-emerald-900 rounded-2xl hover:bg-emerald-100"
            title="Mark as Remembered"
          >
            <CheckIcon class="w-6 h-6" />
          </button>
        </div>

        <button 
          @click="nextCard" 
          class="btn-duo-primary flex-1 py-3 text-sm font-bold"
          :disabled="currentIndex === vocabStore.practiceQueue.length - 1"
          :class="{ 'opacity-50 pointer-events-none': currentIndex === vocabStore.practiceQueue.length - 1 }"
        >
          Next
        </button>
      </div>

      <!-- Helper Keyboard shortcuts hint -->
      <div class="text-center text-xs text-slate-400 dark:text-slate-500 font-medium">
        Tip: Press <span class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono border">Space</span> to flip card, or <span class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono border">Left</span> / <span class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono border">Right</span> arrows to navigate.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useVocabStore } from '../stores/vocabStore';
import { 
  SparklesIcon, 
  SpeakerWaveIcon, 
  XMarkIcon, 
  CheckIcon 
} from '@heroicons/vue/24/outline';
import { StarIcon as StarIconFilled } from '@heroicons/vue/24/solid';
import { StarIcon as StarIconOutline } from '@heroicons/vue/24/outline';

const vocabStore = useVocabStore();
const currentIndex = ref(0);
const isFlipped = ref(false);
const loading = ref(false);

const activeCard = computed(() => {
  return vocabStore.practiceQueue[currentIndex.value] || null;
});

const loadDefaultStack = async () => {
  loading.value = true;
  await vocabStore.startPractice({ limit: 10, mode: 'flashcard' });
  currentIndex.value = 0;
  isFlipped.value = false;
  loading.value = false;
};

const nextCard = () => {
  if (currentIndex.value < vocabStore.practiceQueue.length - 1) {
    isFlipped.value = false;
    currentIndex.value++;
  }
};

const prevCard = () => {
  if (currentIndex.value > 0) {
    isFlipped.value = false;
    currentIndex.value--;
  }
};

const markMastery = async (remembered) => {
  if (!activeCard.value) return;
  await vocabStore.submitAnswer(activeCard.value.id, remembered);
  // Auto proceed to next card
  if (currentIndex.value < vocabStore.practiceQueue.length - 1) {
    nextCard();
  }
};

// Keyboard Shortcuts Integration
const handleKeyDown = (e) => {
  if (!vocabStore.practiceQueue.length) return;
  if (e.code === 'Space') {
    e.preventDefault();
    isFlipped.value = !isFlipped.value;
  } else if (e.code === 'ArrowRight') {
    nextCard();
  } else if (e.code === 'ArrowLeft') {
    prevCard();
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
</script>
