<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useFavouritesStore } from '../stores/favourites'; // 1. Import du store

const route = useRoute();
const router = useRouter();
const store = useFavouritesStore(); // 2. Initialisation

const pokemon = ref(null);
const loading = ref(true);

const typeColors = {
  Acier: '#BBC5C4', Combat: '#A55239', Dragon: '#8859D5', Eau: '#2980EF',
  Électrik: '#FAC000', Fée: '#E29FE6', Feu: '#E72324', Glace: '#74CFC0',
  Insecte: '#8DB321', Normal: '#A5A5A5', Plante: '#7DB01E', Poison: '#9553CD',
  Psy: '#F05F98', Roche: '#B0AA82', Sol: '#AD8C44', Spectre: '#705898',
  Ténèbres: '#4F4747', Vol: '#79A4FF'
};

// 3. Vérifier si le Pokémon actuel est favori
const isFav = computed(() => {
  return pokemon.value && store.favouritePokemons.some(p => p.pokedex_id === pokemon.value.pokedex_id);
});

const loadPokemon = async (id) => {
  loading.value = true;
  try {
    const res = await fetch(`https://tyradex.app/api/v1/pokemon/${id}`);
    const data = await res.json();
    pokemon.value = data;
  } catch (err) {
    console.error("Erreur de fetch :", err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadPokemon(route.params.id);
});

watch(
  () => route.params.id,
  (newId) => {
    loadPokemon(newId);
  }
);

const mainColor = computed(() => {
  if (!pokemon.value) return '#444';
  const firstType = pokemon.value.types[0]?.name;
  return typeColors[firstType] || '#444';
});

const nextPokemon = () => {
  const nextId = parseInt(route.params.id) + 1;
  router.push(`/pokemon/${nextId}`);
};

const prevPokemon = () => {
  const prevId = parseInt(route.params.id) - 1;
  if (prevId > 0) router.push(`/pokemon/${prevId}`);
};
</script>

<template>
  <div class="details-wrapper" :style="{ '--poke-color': mainColor }">
    
    <nav class="top-nav">
      <button @click="router.push('/')" class="btn-back">
        <span>←</span> Pokédex
      </button>

      <div class="pagination">
        <button @click="prevPokemon" :disabled="route.params.id <= 1" class="btn-nav">
          Précédent
        </button>
        <button @click="nextPokemon" class="btn-nav">
          Suivant
        </button>
      </div>
    </nav>

    <div v-if="loading" class="loader">
      <div class="pokeball-spinner"></div>
      <p>Chargement des données...</p>
    </div>

    <div v-else-if="pokemon" class="pokemon-container">
      <section class="hero-section">
        <div class="glow" :style="{ background: mainColor }"></div>
        
        <button 
          class="fav-btn-detail" 
          :class="{ 'is-active': isFav }"
          @click="store.toggleFavourite(pokemon)"
        >
          {{ isFav ? '★' : '☆' }}
        </button>

        <img :src="pokemon.sprites.regular" :alt="pokemon.name.fr" class="main-img" />
        <h1 class="name">{{ pokemon.name.fr }}</h1>
        <div class="type-list">
          <span v-for="t in pokemon.types" :key="t.name" 
                :style="{ backgroundColor: typeColors[t.name] }" class="type-pill">
            {{ t.name }}
          </span>
        </div>
      </section>

      <section class="info-section">
        <div class="card">
          <h3>Statistiques</h3>
          <div class="stats-list">
            <div v-for="(val, name) in pokemon.stats" :key="name" class="stat-row">
              <span class="stat-label">{{ name.replace('_', ' ') }}</span>
              <div class="bar-bg">
                <div class="bar-fill" :style="{ width: (val/1.5) + '%', backgroundColor: mainColor }"></div>
              </div>
              <span class="stat-num">{{ val }}</span>
            </div>
          </div>
        </div>

        <div class="card details-grid">
          <div class="detail-item">
            <span class="label">Poids</span>
            <span class="value">{{ pokemon.weight }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Taille</span>
            <span class="value">{{ pokemon.height }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Génération</span>
            <span class="value">{{ pokemon.generation }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Rang</span>
            <span class="value">#{{ pokemon.pokedex_id }}</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* Tes styles existants ... */

.hero-section {
  position: relative;
  background: white;
  border-radius: 30px;
  padding: 50px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

/* STYLE DU BOUTON ÉTOILE */
.fav-btn-detail {
  position: absolute;
  top: 25px;
  right: 25px;
  background: white;
  border: 2px solid #f1f2f6;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  font-size: 1.8rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: all 0.3s ease;
  color: #ccc;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.fav-btn-detail:hover {
  transform: scale(1.1);
  border-color: #ffcb05;
}

.fav-btn-detail.is-active {
  color: #ffcb05;
  border-color: #ffcb05;
  background: #fffdf2;
}

/* Le reste du CSS ne change pas ... */
.details-wrapper { max-width: 1100px; margin: 0 auto; padding: 40px 20px; min-height: 100vh; }
.top-nav { display: flex; justify-content: space-between; margin-bottom: 30px; }
.btn-back, .btn-nav { background: white; border: 1px solid #ddd; padding: 10px 20px; border-radius: 12px; font-weight: 700; cursor: pointer; transition: 0.3s; }
.btn-nav:hover:not(:disabled) { border-color: var(--poke-color); color: var(--poke-color); }
.pokemon-container { display: grid; grid-template-columns: 1fr 1.5fr; gap: 40px; }
.main-img { width: 280px; z-index: 2; position: relative; filter: drop-shadow(0 10px 20px rgba(0,0,0,0.1)); }
.glow { position: absolute; top: 10%; left: 10%; width: 80%; height: 60%; filter: blur(60px); opacity: 0.2; border-radius: 50%; }
.name { font-size: 3rem; font-weight: 900; margin: 20px 0; color: #2d3436; }
.card { background: white; padding: 30px; border-radius: 25px; margin-bottom: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
.stat-row { display: flex; align-items: center; gap: 15px; margin-bottom: 12px; }
.stat-label { width: 100px; font-size: 0.75rem; text-transform: uppercase; font-weight: 800; color: #a4b0be; }
.bar-bg { flex: 1; height: 10px; background: #f1f2f6; border-radius: 5px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 5px; transition: 0.5s ease-out; }
.stat-num { width: 30px; font-weight: 900; color: #2f3542; }
.details-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
.detail-item { display: flex; flex-direction: column; }
.detail-item .label { font-size: 0.8rem; color: #a4b0be; font-weight: 700; }
.detail-item .value { font-size: 1.2rem; font-weight: 900; color: #2f3542; }
.type-pill { padding: 6px 18px; border-radius: 50px; color: white; font-weight: 800; font-size: 0.8rem; margin: 0 5px; text-transform: uppercase; }

@media (max-width: 850px) { .pokemon-container { grid-template-columns: 1fr; } }
</style>