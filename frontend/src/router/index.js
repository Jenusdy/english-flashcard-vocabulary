import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../pages/HomeView.vue';
import PracticeView from '../pages/PracticeView.vue';
import FlashcardView from '../pages/FlashcardView.vue';
import StatisticsView from '../pages/StatisticsView.vue';
import FavoritesView from '../pages/FavoritesView.vue';
import VocabularyList from '../pages/VocabularyList.vue';
import AdminDashboard from '../pages/AdminDashboard.vue';
import SettingsView from '../pages/SettingsView.vue';

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/practice', name: 'Practice', component: PracticeView },
  { path: '/flashcard', name: 'Flashcard', component: FlashcardView },
  { path: '/statistics', name: 'Statistics', component: StatisticsView },
  { path: '/favorites', name: 'Favorites', component: FavoritesView },
  { path: '/list', name: 'VocabularyList', component: VocabularyList },
  { path: '/admin', name: 'Admin', component: AdminDashboard },
  { path: '/settings', name: 'Settings', component: SettingsView }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
