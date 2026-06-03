<script setup>
import { useFavouritesStore } from './stores/favourites';
import { useAuthStore } from './stores/auth';

const store = useFavouritesStore();
const authStore = useAuthStore();
</script>

<template>
  <nav class="main-nav">
    <div class="nav-content">
      <router-link to="/" class="logo">Poké<span>App</span></router-link>
      
      <div class="links">
        <router-link to="/" class="nav-link">Pokédex</router-link>
        
        <router-link v-if="authStore.isAuthenticated" to="/favoris" class="nav-link fav-link">
          Favoris
          <span v-if="store.favouritePokemons.length > 0" class="fav-count">
            {{ store.favouritePokemons.length }}
          </span>
        </router-link>

        <button @click="authStore.toggleAuthentication" class="auth-btn">
          {{ authStore.isAuthenticated ? 'Déconnexion' : 'Connexion' }}
        </button>
      </div>
    </div>
  </nav>

  <router-view v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<style>
:root { 
  --bg-app: #f5f7fa; 
  --primary: #ff3f34; 
  --accent: #ffcb05; /* Couleur Pokémon Or pour les favoris */
}

body { 
  margin: 0; 
  font-family: 'Inter', sans-serif; 
  background: var(--bg-app); 
}

.main-nav {
  background: white;
  padding: 15px 0;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  position: sticky; 
  top: 0; 
  z-index: 100;
}

.nav-content {
  max-width: 1200px; 
  margin: 0 auto; 
  display: flex;
  justify-content: space-between; 
  align-items: center; 
  padding: 0 20px;
}

.logo { font-weight: 900; font-size: 1.5rem; text-decoration: none; color: #333; }
.logo span { color: var(--primary); }

.links { display: flex; align-items: center; }

.nav-link {
  text-decoration: none; 
  color: #666; 
  font-weight: 600;
  margin-left: 15px; 
  padding: 10px 18px; 
  border-radius: 12px; 
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link:hover {
  background: #f0f2f5;
  color: var(--primary);
}

/* Style du lien actif */
.router-link-active:not(.logo) { 
  background: var(--primary); 
  color: white; 
  box-shadow: 0 4px 12px rgba(255, 63, 52, 0.3);
}

/* Badge pour le nombre de favoris */
.fav-count {
  background: var(--accent);
  color: #333;
  font-size: 0.7rem;
  padding: 2px 7px;
  border-radius: 20px;
  font-weight: 800;
  min-width: 15px;
  text-align: center;
}

/* Bouton d'authentification */
.auth-btn {
  text-decoration: none;
  color: #666;
  font-weight: 600;
  margin-left: 15px;
  padding: 10px 18px;
  border-radius: 12px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
}

.auth-btn:hover {
  background: #f0f2f5;
  color: var(--primary);
}

/* Transition entre les pages */
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.fade-enter-from { opacity: 0; transform: translateY(10px); }
.fade-leave-to { opacity: 0; transform: translateY(-10px); }
</style>