import { defineStore } from 'pinia';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export const useVocabStore = defineStore('vocab', {
  state: () => ({
    vocabularies: [],
    loading: false,
    error: null,
    statistics: {
      stats: {
        wordsLearned: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        currentStreak: 0,
        longestStreak: 0
      },
      progressByCategory: [],
      totalWords: 0,
      masteredWords: 0
    },
    practiceQueue: [],
    currentPracticeIndex: 0,
    practiceLimit: 10,
    practiceCategory: '',
    practiceDifficulty: '',
    practiceMode: 'all', // all, multiple_choice, flashcard, type
    darkMode: localStorage.getItem('theme') === 'dark'
  }),

  getters: {
    accuracyPercent() {
      const total = this.statistics.stats.correctAnswers + this.statistics.stats.wrongAnswers;
      if (total === 0) return 0;
      return Math.round((this.statistics.stats.correctAnswers / total) * 100);
    },
    favorites() {
      return this.vocabularies.filter(v => v.favorite);
    }
  },

  actions: {
    toggleTheme() {
      this.darkMode = !this.darkMode;
      localStorage.setItem('theme', this.darkMode ? 'dark' : 'light');
      this.applyTheme();
    },

    applyTheme() {
      if (this.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },

    async fetchVocabularies(filters = {}) {
      this.loading = true;
      this.error = null;
      try {
        const params = new URLSearchParams();
        if (filters.category) params.append('category', filters.category);
        if (filters.difficulty) params.append('difficulty', filters.difficulty);
        if (filters.partOfSpeech) params.append('partOfSpeech', filters.partOfSpeech);
        if (filters.mastered !== undefined) params.append('mastered', filters.mastered);
        if (filters.favorite !== undefined) params.append('favorite', filters.favorite);
        if (filters.search) params.append('search', filters.search);

        const res = await axios.get(`${API_BASE}/vocabularies?${params.toString()}`);
        this.vocabularies = res.data;
      } catch (err) {
        this.error = err.message || 'Failed to fetch vocabulary.';
      } finally {
        this.loading = false;
      }
    },

    async fetchStatistics() {
      try {
        const res = await axios.get(`${API_BASE}/statistics`);
        this.statistics = res.data;
      } catch (err) {
        console.error('Failed to load statistics', err);
      }
    },

    async resetStatistics() {
      try {
        const res = await axios.post(`${API_BASE}/statistics/reset`);
        this.statistics.stats = res.data;
        await this.fetchStatistics();
      } catch (err) {
        console.error(err);
      }
    },

    async toggleFavorite(id) {
      try {
        const res = await axios.post(`${API_BASE}/favorites`, { id });
        
        // Update item local cache state
        const idx = this.vocabularies.findIndex(v => v.id === id);
        if (idx !== -1) {
          this.vocabularies[idx].favorite = res.data.favorite;
        }

        // Check if queue has it
        const queueIdx = this.practiceQueue.findIndex(v => v.id === id);
        if (queueIdx !== -1) {
          this.practiceQueue[queueIdx].favorite = res.data.favorite;
        }
      } catch (err) {
        console.error(err);
      }
    },

    async submitAnswer(id, correct) {
      try {
        const res = await axios.post(`${API_BASE}/practice/answer`, { id, correct });
        this.statistics.stats = res.data;
        
        // Mark inside vocabulary list
        const idx = this.vocabularies.findIndex(v => v.id === id);
        if (idx !== -1) {
          this.vocabularies[idx].timesPracticed += 1;
          if (correct) this.vocabularies[idx].timesCorrect += 1;
          this.vocabularies[idx].mastered = this.vocabularies[idx].timesCorrect >= 3;
        }

        await this.fetchStatistics();
      } catch (err) {
        console.error('Error submitting answer', err);
      }
    },

    async startPractice(options = {}) {
      this.loading = true;
      try {
        this.practiceLimit = options.limit || 10;
        this.practiceCategory = options.category || '';
        this.practiceDifficulty = options.difficulty || '';
        this.practiceMode = options.mode || 'all';

        const params = new URLSearchParams();
        params.append('limit', this.practiceLimit);
        if (this.practiceCategory) params.append('category', this.practiceCategory);
        if (this.practiceDifficulty) params.append('difficulty', this.practiceDifficulty);
        
        if (options.wrongOnly) {
          params.append('mode', 'wrong_review');
        } else if (options.favoritesOnly) {
          params.append('mode', 'favorites');
        }

        const res = await axios.get(`${API_BASE}/practice/random?${params.toString()}`);
        this.practiceQueue = res.data;
        this.currentPracticeIndex = 0;
      } catch (err) {
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    speakWord(word) {
      if ('speechSynthesis' in window) {
        // Stop current speaking
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    },

    async deleteVocabulary(id) {
      try {
        await axios.delete(`${API_BASE}/vocabularies/${id}`);
        this.vocabularies = this.vocabularies.filter(v => v.id !== id);
        await this.fetchStatistics();
      } catch (err) {
        console.error(err);
      }
    },

    async createVocabulary(data) {
      try {
        const res = await axios.post(`${API_BASE}/vocabularies`, data);
        this.vocabularies.unshift(res.data);
        await this.fetchStatistics();
      } catch (err) {
        console.error(err);
      }
    },

    async updateVocabulary(id, data) {
      try {
        const res = await axios.put(`${API_BASE}/vocabularies/${id}`, data);
        const idx = this.vocabularies.findIndex(v => v.id === id);
        if (idx !== -1) {
          this.vocabularies[idx] = res.data;
        }
        await this.fetchStatistics();
      } catch (err) {
        console.error(err);
      }
    }
  }
});
