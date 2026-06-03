<script setup>
import { useFavouritesStore } from '../stores/favourites'
import PokemonCard from '../components/PokemonCard.vue'

const store = useFavouritesStore()
</script>

<template>
  <div class="app-container">
    <header class="header">
      <h1 class="title">Mes <span>Favoris</span></h1>
      
      <div class="controls" v-if="store.favouritePokemons.length > 0">
        <button @click="store.clearAll()" class="clear-btn">
          🗑️ Tout vider
        </button>
      </div>
    </header>

    <main class="grid-container">
      <PokemonCard 
        v-for="p in store.favouritePokemons" 
        :key="p.pokedex_id" 
        :pokemon="p"
      />
    </main>

    <div v-if="store.favouritePokemons.length === 0" class="empty-state">
      <p>Votre Pokédex de favoris est vide pour le moment.</p>
      <router-link to="/" class="back-link">Retourner à la liste</router-link>
    </div>
  </div>
</template>

<style scoped>
.clear-btn {
  background: #ff3f34;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer;
  transition: 0.3s;
}

.clear-btn:hover { background: #e71e14; transform: scale(1.05); }

.empty-state {
  text-align: center;
  margin-top: 100px;
  font-size: 1.2rem;
  color: #666;
}

.back-link {
  display: inline-block;
  margin-top: 20px;
  color: var(--primary);
  text-decoration: none;
  font-weight: bold;
}
</style>