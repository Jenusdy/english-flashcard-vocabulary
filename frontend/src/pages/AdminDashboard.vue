<template>
  <div class="space-y-6 animate-pop-in">
    <!-- Header Title -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 class="text-3xl font-extrabold tracking-tight">Admin Dashboard</h2>
        <p class="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage database records directly. Run CSV operations or CRUD edits.</p>
      </div>
      
      <div class="flex items-center space-x-2">
        <button @click="triggerCSVExport" class="btn-duo-outline text-slate-700 py-2.5 px-4 text-xs font-bold flex items-center space-x-2">
          <ArrowDownTrayIcon class="w-4 h-4" />
          <span>Export CSV</span>
        </button>
        <button @click="triggerCSVImportClick" class="btn-duo-outline text-slate-700 py-2.5 px-4 text-xs font-bold flex items-center space-x-2">
          <ArrowUpTrayIcon class="w-4 h-4" />
          <span>Import CSV</span>
        </button>
        <input 
          type="file" 
          ref="csvFileInput" 
          class="hidden" 
          accept=".csv" 
          @change="handleCSVImport" 
        />
        
        <button @click="openAddModal" class="btn-duo-primary py-2.5 px-5 text-xs font-bold">
          Add New Word
        </button>
      </div>
    </div>

    <!-- Alert / CSV progress feedback -->
    <div v-if="alertMessage" class="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 font-bold text-sm flex items-center justify-between">
      <span>{{ alertMessage }}</span>
      <button @click="alertMessage = ''" class="text-emerald-500 hover:text-emerald-700">Dismiss</button>
    </div>

    <!-- Table Management view -->
    <div class="card-duo overflow-hidden p-0 border-b-4">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th class="p-4">Word</th>
              <th class="p-4">Meaning</th>
              <th class="p-4">POS</th>
              <th class="p-4">Category</th>
              <th class="p-4">Difficulty</th>
              <th class="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-sm font-semibold">
            <tr 
              v-for="word in vocabStore.vocabularies" 
              :key="word.id"
              class="hover:bg-slate-50/50 dark:hover:bg-slate-800/40"
            >
              <td class="p-4 font-bold">{{ word.word }}</td>
              <td class="p-4 text-emerald-600 dark:text-emerald-400">{{ word.meaning }}</td>
              <td class="p-4">
                <span class="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-[10px] font-bold text-slate-500 uppercase">
                  {{ word.partOfSpeech }}
                </span>
              </td>
              <td class="p-4 text-xs text-slate-400">{{ word.category }}</td>
              <td class="p-4">
                <span class="text-xs font-bold uppercase">{{ word.difficulty }}</span>
              </td>
              <td class="p-4 text-right space-x-2">
                <button 
                  @click="openEditModal(word)"
                  class="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-blue-500"
                  title="Edit Word"
                >
                  <PencilSquareIcon class="w-5 h-5" />
                </button>
                <button 
                  @click="deleteWord(word.id)"
                  class="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-red-500"
                  title="Delete Word"
                >
                  <TrashIcon class="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add/Edit CRUD Modal Dialog Dialog -->
    <div v-if="showFormModal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-xl w-full p-6 space-y-5 animate-pop-in border border-slate-200 dark:border-slate-700 shadow-2xl overflow-y-auto max-h-[90vh]">
        <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
          <h3 class="text-xl font-extrabold">{{ isEditing ? 'Edit Vocabulary' : 'Add Vocabulary' }}</h3>
          <button @click="showFormModal = false" class="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500">
            <XMarkIcon class="w-6 h-6" />
          </button>
        </div>

        <form @submit.prevent="submitForm" class="space-y-4 text-sm font-semibold">
          <!-- Word and Meaning row -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-400 uppercase">English Word *</label>
              <input 
                v-model="form.word" 
                type="text" 
                required 
                class="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2"
              />
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-400 uppercase">Meaning (Indonesian) *</label>
              <input 
                v-model="form.meaning" 
                type="text" 
                required 
                class="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2"
              />
            </div>
          </div>

          <!-- Part Of Speech & Pronunciation -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-400 uppercase">Part Of Speech *</label>
              <select 
                v-model="form.partOfSpeech"
                required
                class="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2"
              >
                <option value="Noun">Noun</option>
                <option value="Verb">Verb</option>
                <option value="Adjective">Adjective</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-400 uppercase">IPA Pronunciation</label>
              <input 
                v-model="form.pronunciation" 
                type="text" 
                placeholder="/ɡoʊ/"
                class="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2"
              />
            </div>
          </div>

          <!-- Verb Conjugations display (only if Verb selected) -->
          <div v-if="form.partOfSpeech === 'Verb'" class="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-3">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Verb Forms (V1, V2, V3)</span>
            <div class="grid grid-cols-3 gap-3">
              <div class="space-y-1">
                <label class="text-[10px] text-slate-400 font-bold uppercase">V1 (Base)</label>
                <input v-model="form.v1" type="text" class="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5" />
              </div>
              <div class="space-y-1">
                <label class="text-[10px] text-slate-400 font-bold uppercase">V2 (Past)</label>
                <input v-model="form.v2" type="text" class="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5" />
              </div>
              <div class="space-y-1">
                <label class="text-[10px] text-slate-400 font-bold uppercase">V3 (Participle)</label>
                <input v-model="form.v3" type="text" class="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5" />
              </div>
            </div>
          </div>

          <!-- Difficulty and Category -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-400 uppercase">Difficulty</label>
              <select 
                v-model="form.difficulty"
                class="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-400 uppercase">Category</label>
              <select 
                v-model="form.category"
                class="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2"
              >
                <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
              </select>
            </div>
          </div>

          <!-- Example sentence and Translation -->
          <div class="space-y-3">
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-400 uppercase">Example Sentence</label>
              <input 
                v-model="form.sentence" 
                type="text" 
                class="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2"
              />
            </div>
            <div class="space-y-1">
              <label class="text-xs font-bold text-slate-400 uppercase">Sentence Translation (Indonesian)</label>
              <input 
                v-model="form.sentenceTranslation" 
                type="text" 
                class="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2"
              />
            </div>
          </div>

          <!-- Buttons -->
          <div class="flex items-center space-x-2 pt-2">
            <button 
              type="button" 
              @click="showFormModal = false" 
              class="btn-duo-outline flex-1 py-2.5"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              class="btn-duo-primary flex-1 py-2.5"
            >
              Save Word
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useVocabStore } from '../stores/vocabStore';
import axios from 'axios';
import { 
  ArrowDownTrayIcon, 
  ArrowUpTrayIcon, 
  XMarkIcon,
  PencilSquareIcon,
  TrashIcon
} from '@heroicons/vue/24/outline';

const vocabStore = useVocabStore();
const csvFileInput = ref(null);
const alertMessage = ref('');
const showFormModal = ref(false);
const isEditing = ref(false);
const activeWordId = ref(null);

const categories = ["Daily Conversation", "Food", "Travel", "Business", "Technology", "Academic", "IELTS", "TOEFL"];

const form = ref({
  word: '',
  meaning: '',
  partOfSpeech: 'Noun',
  v1: '',
  v2: '',
  v3: '',
  pronunciation: '',
  sentence: '',
  sentenceTranslation: '',
  difficulty: 'Easy',
  category: 'Daily Conversation'
});

const triggerCSVExport = () => {
  window.open('http://localhost:5000/api/export-csv', '_blank');
};

const triggerCSVImportClick = () => {
  csvFileInput.value.click();
};

const handleCSVImport = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('file', file);

  try {
    const res = await axios.post('http://localhost:5000/api/import-csv', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    alertMessage.value = res.data.message || 'CSV imported successfully!';
    vocabStore.fetchVocabularies();
  } catch (err) {
    console.error(err);
    alertMessage.value = 'Failed to import CSV file.';
  } finally {
    // reset input
    csvFileInput.value.value = '';
  }
};

const openAddModal = () => {
  isEditing.value = false;
  activeWordId.value = null;
  form.value = {
    word: '',
    meaning: '',
    partOfSpeech: 'Noun',
    v1: '',
    v2: '',
    v3: '',
    pronunciation: '',
    sentence: '',
    sentenceTranslation: '',
    difficulty: 'Easy',
    category: 'Daily Conversation'
  };
  showFormModal.value = true;
};

const openEditModal = (word) => {
  isEditing.value = true;
  activeWordId.value = word.id;
  form.value = { ...word };
  showFormModal.value = true;
};

const deleteWord = async (id) => {
  if (confirm("Are you sure you want to delete this vocabulary item?")) {
    await vocabStore.deleteVocabulary(id);
  }
};

const submitForm = async () => {
  if (isEditing.value) {
    await vocabStore.updateVocabulary(activeWordId.value, form.value);
  } else {
    await vocabStore.createVocabulary(form.value);
  }
  showFormModal.value = false;
  vocabStore.fetchVocabularies();
};

onMounted(() => {
  vocabStore.fetchVocabularies();
});
</script>
