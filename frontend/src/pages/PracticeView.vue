<template>
  <div class="max-w-2xl mx-auto space-y-6 animate-pop-in">
    <!-- Queue Empty State -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-20 space-y-4">
      <div class="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin"></div>
      <p class="text-slate-500 font-bold">Assembling practice set...</p>
    </div>

    <div v-else-if="!vocabStore.practiceQueue.length" class="card-duo text-center py-16 space-y-6">
      <div class="mx-auto w-16 h-16 bg-slate-100 dark:bg-slate-700/60 rounded-full flex items-center justify-center text-slate-400">
        <SparklesIcon class="w-8 h-8" />
      </div>
      <div>
        <h3 class="text-2xl font-extrabold mb-2">No words to practice</h3>
        <p class="text-slate-500 max-w-sm mx-auto text-sm">
          Adjust your filter settings or add new vocabulary words in the Admin section to get started.
        </p>
      </div>
      <router-link to="/" class="btn-duo-primary inline-block">
        Go Back Home
      </router-link>
    </div>

    <!-- Active Practice Arena -->
    <div v-else-if="currentWord && !isFinished" class="space-y-6">
      <!-- Session Header Progress -->
      <div class="flex items-center justify-between space-x-4">
        <!-- Close Practice -->
        <router-link to="/" class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
          <XMarkIcon class="w-6 h-6" />
        </router-link>

        <!-- Progress Bar (Duolingo style) -->
        <div class="flex-1 h-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div 
            class="h-full bg-brand progress-bar-fill" 
            :style="{ width: `${((vocabStore.currentPracticeIndex) / vocabStore.practiceQueue.length) * 100}%` }"
          ></div>
        </div>

        <span class="text-xs font-bold text-slate-400 whitespace-nowrap">
          {{ vocabStore.currentPracticeIndex + 1 }} / {{ vocabStore.practiceQueue.length }}
        </span>
      </div>

      <!-- Main Practice Challenge Card -->
      <div class="card-duo space-y-8 min-h-[250px] flex flex-col justify-between">
        
        <!-- Word display area -->
        <div class="text-center space-y-4 py-6">
          <span class="inline-block bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full text-xs font-extrabold text-slate-500 uppercase tracking-widest">
            {{ currentWord.partOfSpeech }}
          </span>

          <!-- Before checking: show Meaning and Masked Sentence -->
          <div v-if="!checked" class="space-y-4">
            <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-brand">
              {{ currentWord.meaning }}
            </h2>
            <p v-if="currentWord.sentence" class="text-lg md:text-xl font-semibold text-slate-700 dark:text-slate-300 italic px-4">
              "{{ maskedSentence }}"
            </p>
          </div>

          <!-- After checking: reveal the English Word, Pronunciation, and full Sentence -->
          <div v-else class="space-y-4">
            <div class="flex items-center justify-center space-x-3">
              <h2 class="text-4xl md:text-5xl font-extrabold tracking-tight text-emerald-600 dark:text-emerald-400">
                {{ currentWord.word }}
              </h2>
              <button 
                @click="vocabStore.speakWord(currentWord.word)"
                class="p-2 rounded-full bg-emerald-50 dark:bg-slate-700 hover:bg-emerald-100 text-brand transition-colors"
                title="Listen Pronunciation"
              >
                <SpeakerWaveIcon class="w-5 h-5" />
              </button>
            </div>
            <p v-if="currentWord.pronunciation" class="text-slate-400 font-mono text-sm">
              {{ currentWord.pronunciation }}
            </p>
            <div class="text-slate-500 dark:text-slate-400 text-sm">
              Meaning: <span class="font-bold text-slate-700 dark:text-slate-200">{{ currentWord.meaning }}</span>
            </div>
          </div>
        </div>

        <!-- Mode-Specific Interaction Fields -->
        <div class="space-y-4">
          <!-- MODE 1: Write Meaning -->
          <div v-if="resolvedMode === 'type'" class="space-y-4">
            <div class="relative">
              <input 
                v-model="typedAnswer"
                type="text"
                placeholder="Type English word..."
                class="w-full bg-slate-50 dark:bg-slate-700/60 border-2 border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 font-bold text-lg focus:outline-none focus:border-brand"
                @keyup.enter="handleCheck"
                :disabled="checked"
                ref="typeInput"
              />
            </div>
          </div>

          <!-- MODE 2: Multiple Choice Choices -->
          <div v-else-if="resolvedMode === 'multiple_choice'" class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button 
              v-for="opt in currentWord.options" 
              :key="opt"
              @click="selectOption(opt)"
              class="p-4 rounded-2xl border-2 font-bold text-left transition-all"
              :class="getOptionClass(opt)"
              :disabled="checked"
            >
              {{ opt }}
            </button>
          </div>
        </div>

        <!-- V1 V2 V3 Verb details indicator -->
        <div v-if="checked && currentWord.partOfSpeech === 'Verb' && (currentWord.v1 || currentWord.v2 || currentWord.v3)" class="border-t border-slate-100 dark:border-slate-700 pt-6 space-y-3">
          <div class="grid grid-cols-3 gap-2 text-center bg-slate-50 dark:bg-slate-900/40 p-3 rounded-2xl">
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase">V1 (Base)</span>
              <p class="font-extrabold text-sm text-slate-700 dark:text-slate-300">{{ currentWord.v1 || '-' }}</p>
            </div>
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase">V2 (Past)</span>
              <p class="font-extrabold text-sm text-slate-700 dark:text-slate-300">{{ currentWord.v2 || '-' }}</p>
            </div>
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase">V3 (Past Participle)</span>
              <p class="font-extrabold text-sm text-slate-700 dark:text-slate-300">{{ currentWord.v3 || '-' }}</p>
            </div>
          </div>
        </div>

      </div>

      <!-- Action Bottom Bar / Immediate Check Evaluation Banner -->
      <div 
        class="card-duo p-5 flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-200"
        :class="getBottomBannerClass()"
      >
        <div class="flex items-center space-x-3 w-full md:w-auto">
          <!-- Icon Indicator -->
          <div v-if="checked" class="p-2.5 rounded-full bg-white text-slate-800 flex items-center justify-center">
            <CheckIcon v-if="isCorrect" class="w-6 h-6 text-emerald-600" />
            <XMarkIcon v-else class="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p v-if="!checked" class="font-bold text-sm text-slate-500 dark:text-slate-400">Think carefully, take your time.</p>
            <p v-else-if="isCorrect" class="font-extrabold text-lg text-emerald-800 dark:text-emerald-300">Fantastic! Correct Answer.</p>
            <div v-else class="space-y-0.5">
              <p class="font-extrabold text-lg text-red-800 dark:text-red-300">Incorrect</p>
              <p class="text-xs text-red-700 dark:text-red-300/80">Correct word: <span class="font-bold text-sm underline">{{ currentWord.word }}</span></p>
            </div>
          </div>
        </div>

        <div class="w-full md:w-auto flex items-center space-x-2">
          <!-- Skip Option -->
          <button 
            v-if="!checked" 
            @click="handleSkip" 
            class="btn-duo-outline flex-1 md:flex-initial py-2.5 border-slate-300 dark:border-slate-600"
          >
            Skip
          </button>
          
          <!-- Submit/Check/Next Action -->
          <button 
            @click="handleCheck" 
            class="flex-1 md:flex-initial py-2.5"
            :class="checked ? 'btn-duo-primary' : 'btn-duo-secondary'"
          >
            {{ checked ? 'Continue' : 'Check' }}
          </button>
        </div>
      </div>

      <!-- Extra detail cards when answer is revealed -->
      <div v-if="checked" class="card-duo space-y-4 animate-pop-in">
        <h4 class="font-bold text-sm text-slate-400 uppercase tracking-widest">Example Sentence</h4>
        <div class="space-y-1">
          <p class="font-bold text-lg text-slate-800 dark:text-slate-200">"{{ currentWord.sentence || 'No example sentence added.' }}"</p>
          <p v-if="currentWord.sentenceTranslation" class="text-sm text-slate-500 dark:text-slate-400 italic">"{{ currentWord.sentenceTranslation }}"</p>
        </div>
      </div>

    </div>

    <!-- Session Recap State -->
    <div v-else-if="isFinished" class="card-duo text-center py-12 space-y-8 animate-pop-in">
      <div class="mx-auto w-20 h-20 bg-emerald-50 dark:bg-emerald-950/40 rounded-full flex items-center justify-center text-emerald-500 border border-emerald-100 dark:border-emerald-900/40">
        <TrophyIcon class="w-10 h-10" />
      </div>
      
      <div class="space-y-2">
        <h3 class="text-3xl font-extrabold tracking-tight">Practice Complete!</h3>
        <p class="text-slate-500 max-w-sm mx-auto text-sm">
          Great job completing your practice session. Here's how you performed:
        </p>
      </div>

      <div class="grid grid-cols-3 gap-4 max-w-md mx-auto bg-slate-50 dark:bg-slate-900/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
        <div>
          <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Correct</span>
          <p class="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{{ sessionCorrect }}</p>
        </div>
        <div>
          <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Incorrect</span>
          <p class="text-2xl font-extrabold text-red-500 mt-1">{{ sessionTotal - sessionCorrect }}</p>
        </div>
        <div>
          <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Accuracy</span>
          <p class="text-2xl font-extrabold text-brand mt-1">
            {{ sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 0 }}%
          </p>
        </div>
      </div>

      <div class="flex justify-center space-x-3 pt-4">
        <button @click="resetQueueAndGoHome" class="btn-duo-primary px-8">
          Back to Home
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useVocabStore } from '../stores/vocabStore';
import { 
  SparklesIcon, 
  XMarkIcon, 
  SpeakerWaveIcon, 
  CheckIcon,
  TrophyIcon
} from '@heroicons/vue/24/outline';

const router = useRouter();
const vocabStore = useVocabStore();

const typedAnswer = ref('');
const selectedChoice = ref('');
const checked = ref(false);
const isCorrect = ref(false);
const typeInput = ref(null);

// Session stats tracking
const sessionCorrect = ref(0);
const sessionTotal = ref(0);

const currentWord = computed(() => {
  return vocabStore.practiceQueue[vocabStore.currentPracticeIndex] || null;
});

const isFinished = computed(() => {
  return vocabStore.practiceQueue.length > 0 && vocabStore.currentPracticeIndex >= vocabStore.practiceQueue.length;
});

// Mask the target English word and its inflected forms in the sentence
const maskedSentence = computed(() => {
  if (!currentWord.value || !currentWord.value.sentence) return '';
  let sentence = currentWord.value.sentence;
  
  // Collect the word itself and its forms v1, v2, v3
  const wordsToReplace = new Set([
    currentWord.value.word.toLowerCase(),
    (currentWord.value.v1 || '').toLowerCase(),
    (currentWord.value.v2 || '').toLowerCase(),
    (currentWord.value.v3 || '').toLowerCase()
  ].filter(Boolean));

  for (const w of wordsToReplace) {
    const regex = new RegExp(`\\b${w}\\b`, 'gi');
    sentence = sentence.replace(regex, '____');
  }

  // Common suffix variations for safety
  const wordBase = currentWord.value.word.toLowerCase();
  const variations = [
    wordBase,
    wordBase + 's',
    wordBase + 'es',
    wordBase + 'ed',
    wordBase + 'd',
    wordBase + 'ing'
  ];
  for (const v of variations) {
    const r = new RegExp(`\\b${v}\\b`, 'gi');
    sentence = sentence.replace(r, '____');
  }

  return sentence;
});

// If the practice settings mode is 'all' we fallback dynamically to multiple_choice/type depending on difficulty or category
const resolvedMode = computed(() => {
  if (vocabStore.practiceMode === 'all') {
    // If it has predefined options (created by server logic), play multiple choice, otherwise type
    return currentWord.value?.options?.length ? 'multiple_choice' : 'type';
  }
  return vocabStore.practiceMode; // 'multiple_choice' or 'type'
});

const selectOption = (opt) => {
  if (checked.value) return;
  selectedChoice.value = opt;
};

const getOptionClass = (opt) => {
  if (!checked.value) {
    return selectedChoice.value === opt
      ? 'border-brand bg-emerald-50 dark:bg-emerald-950/20 text-brand'
      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-slate-300';
  }

  // Answer Checked Visual Styles
  if (opt.toLowerCase() === currentWord.value.word.toLowerCase()) {
    return 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300';
  }
  if (selectedChoice.value === opt && opt.toLowerCase() !== currentWord.value.word.toLowerCase()) {
    return 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300';
  }
  return 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400';
};

const getBottomBannerClass = () => {
  if (!checked.value) return 'border-slate-200 dark:border-slate-700';
  return isCorrect.value
    ? 'bg-emerald-100 border-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-800'
    : 'bg-red-100 border-red-300 dark:bg-red-950/40 dark:border-red-800';
};

const sanitizeInput = (text) => {
  return text.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
};

const handleCheck = () => {
  if (checked.value) {
    // Move to next word
    checked.value = false;
    isCorrect.value = false;
    typedAnswer.value = '';
    selectedChoice.value = '';
    
    vocabStore.currentPracticeIndex++;
    return;
  }

  // Check correctness of current guess against English word (or inflections)
  let userAns = '';
  let correctAns = sanitizeInput(currentWord.value.word);

  if (resolvedMode.value === 'type') {
    userAns = sanitizeInput(typedAnswer.value);
  } else {
    userAns = sanitizeInput(selectedChoice.value);
  }

  const validAnswers = [
    correctAns,
    sanitizeInput(currentWord.value.v1 || ''),
    sanitizeInput(currentWord.value.v2 || ''),
    sanitizeInput(currentWord.value.v3 || '')
  ].filter(Boolean);

  isCorrect.value = validAnswers.includes(userAns);

  // Submit statistics record update to server
  vocabStore.submitAnswer(currentWord.value.id, isCorrect.value);
  checked.value = true;

  // Track session stats
  sessionTotal.value++;
  if (isCorrect.value) {
    sessionCorrect.value++;
  }

  // Speak the word after check to reinforce learning
  vocabStore.speakWord(currentWord.value.word);
};

const handleSkip = () => {
  checked.value = true;
  isCorrect.value = false;
  vocabStore.submitAnswer(currentWord.value.id, false);
  vocabStore.speakWord(currentWord.value.word);

  // Track session stats
  sessionTotal.value++;
};

const resetQueueAndGoHome = () => {
  vocabStore.practiceQueue = [];
  vocabStore.currentPracticeIndex = 0;
  router.push('/');
};

// Focus input on word change
watch(currentWord, (newVal) => {
  if (newVal) {
    if (resolvedMode.value === 'type') {
      nextTick(() => {
        typeInput.value?.focus();
      });
    }
  }
}, { immediate: true });
</script>
