import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import PokeList from '../views/PokeList.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: PokeList },
    { path: '/pokemon/:id', component: () => import('../views/PokeDetails.vue') },
    { path: '/favoris', component: () => import('../views/FavouritesView.vue') }
  ]
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.path === '/favoris' && !authStore.isAuthenticated) {
    // Rediriger vers la page d'accueil si non authentifié
    next('/')
  } else {
    next()
  }
})

export default router