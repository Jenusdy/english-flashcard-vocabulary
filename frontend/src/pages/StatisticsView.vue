<template>
  <div class="space-y-8 animate-pop-in">
    <!-- Header Title -->
    <div>
      <h2 class="text-3xl font-extrabold tracking-tight">Learning Statistics</h2>
      <p class="text-slate-500 dark:text-slate-400 text-sm mt-1">Detailed analysis of your vocabulary masteries and progress metrics.</p>
    </div>

    <!-- Quick Stats Cards Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="card-duo">
        <div class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Words Mastered</div>
        <div class="text-3xl font-extrabold text-slate-800 dark:text-white">
          {{ vocabStore.statistics.masteredWords }}
        </div>
        <span class="text-[10px] font-semibold text-slate-400">Total in DB: {{ vocabStore.statistics.totalWords }}</span>
      </div>

      <div class="card-duo">
        <div class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Accuracy</div>
        <div class="text-3xl font-extrabold text-emerald-500">
          {{ vocabStore.accuracyPercent }}%
        </div>
        <span class="text-[10px] font-semibold text-slate-400">Correct: {{ vocabStore.statistics.stats.correctAnswers }}</span>
      </div>

      <div class="card-duo">
        <div class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Wrong Answers</div>
        <div class="text-3xl font-extrabold text-red-500">
          {{ vocabStore.statistics.stats.wrongAnswers }}
        </div>
        <span class="text-[10px] font-semibold text-slate-400">Needs review</span>
      </div>

      <div class="card-duo">
        <div class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Current Streak</div>
        <div class="text-3xl font-extrabold text-amber-500">
          {{ vocabStore.statistics.stats.currentStreak }}
        </div>
        <span class="text-[10px] font-semibold text-slate-400">Longest: {{ vocabStore.statistics.stats.longestStreak }} days</span>
      </div>
    </div>

    <!-- Charts and Category Progress row layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Chart.js Visualization Wrapper -->
      <div class="card-duo lg:col-span-2 space-y-4">
        <h3 class="font-extrabold text-lg tracking-tight">Answer Distribution</h3>
        <div class="h-64 relative flex items-center justify-center">
          <canvas ref="chartCanvas"></canvas>
        </div>
      </div>

      <!-- Categories Progress Status -->
      <div class="card-duo space-y-4">
        <h3 class="font-extrabold text-lg tracking-tight">Progress by Category</h3>
        
        <div class="space-y-4">
          <div 
            v-for="cat in vocabStore.statistics.progressByCategory" 
            :key="cat.category" 
            class="space-y-1.5"
          >
            <div class="flex items-center justify-between text-xs font-bold">
              <span>{{ cat.category }}</span>
              <span class="text-slate-400">{{ cat.mastered }} / {{ cat.total }} mastered</span>
            </div>
            
            <!-- Progress Bar -->
            <div class="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div 
                class="h-full bg-emerald-500 transition-all duration-300"
                :style="{ width: `${cat.total > 0 ? (cat.mastered / cat.total) * 100 : 0}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Reset stats bottom section control -->
    <div class="card-duo bg-red-50/50 dark:bg-red-950/10 border-red-200 dark:border-red-900/60 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <h4 class="font-bold text-slate-800 dark:text-red-300">Reset learning stats?</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400">This will clear your accuracy score, streaks, and reset all words back to "Not Mastered".</p>
      </div>
      <button @click="resetStats" class="btn-duo-outline text-red-500 border-red-200 hover:bg-red-50 dark:border-red-900/60 dark:hover:bg-red-950/20 py-2 px-4 text-sm">
        Reset Statistics
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { Chart, registerables } from 'chart.js';
import { useVocabStore } from '../stores/vocabStore';

Chart.register(...registerables);

const vocabStore = useVocabStore();
const chartCanvas = ref(null);
let chartInstance = null;

const renderChart = () => {
  if (chartInstance) {
    chartInstance.destroy();
  }

  const ctx = chartCanvas.value.getContext('2d');
  const correct = vocabStore.statistics.stats.correctAnswers || 0;
  const wrong = vocabStore.statistics.stats.wrongAnswers || 0;

  // If stats are empty, seed values for visual reference mockup representation
  const data = (correct === 0 && wrong === 0) 
    ? [1, 1] 
    : [correct, wrong];
  
  const labels = (correct === 0 && wrong === 0)
    ? ['No Correct Answers yet', 'No Errors yet']
    : ['Correct Answers', 'Wrong Answers'];

  chartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: ['#10b981', '#ef4444'],
        borderWidth: 0,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: {
              family: 'Outfit',
              weight: 'bold'
            },
            color: vocabStore.darkMode ? '#e2e8f0' : '#475569'
          }
        }
      },
      cutout: '70%'
    }
  });
};

const resetStats = async () => {
  if (confirm("Are you absolutely sure you want to reset all learning progress statistics?")) {
    await vocabStore.resetStatistics();
    renderChart();
  }
};

onMounted(async () => {
  await vocabStore.fetchStatistics();
  renderChart();
});

watch(() => vocabStore.darkMode, () => {
  renderChart();
});
</script>
