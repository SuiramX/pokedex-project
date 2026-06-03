<script setup>
import { computed } from 'vue';
import { useFavouritesStore } from '../stores/favourites'; // Import de Pinia
import { useAuthStore } from '../stores/auth'; // Import du store auth

const props = defineProps(['pokemon']);
const emit = defineEmits(['close']);

const store = useFavouritesStore();
const authStore = useAuthStore();

const typeColors = {
  Acier: '#BBC5C4', Combat: '#A55239', Dragon: '#8859D5', Eau: '#2980EF',
  Électrik: '#FAC000', Fée: '#E29FE6', Feu: '#E72324', Glace: '#74CFC0',
  Insecte: '#8DB321', Normal: '#A5A5A5', Plante: '#7DB01E', Poison: '#9553CD',
  Psy: '#F05F98', Roche: '#B0AA82', Sol: '#AD8C44', Spectre: '#705898',
  Ténèbres: '#4F4747', Vol: '#79A4FF'
};

// Vérification si le pokemon est en favori
const isFav = computed(() => 
  store.favouritePokemons.some(p => p.pokedex_id === props.pokemon.pokedex_id)
);

// Couleur principale pour le thème dynamique
const mainColor = computed(() => {
  const firstType = props.pokemon.types[0]?.name;
  return typeColors[firstType] || '#444444';
});

// Styles dynamiques du modal
const modalTheme = computed(() => {
  return {
    '--type-color': mainColor.value,
    '--type-bg': `linear-gradient(135deg, #1a1c2c 0%, ${mainColor.value}44 100%)`,
    'borderColor': `${mainColor.value}66`
  };
});

const getStatWidth = (val) => (val / 150) * 100 + '%';
</script>

<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-content" @click.stop :style="modalTheme">
      
      <button 
        v-if="authStore.isAuthenticated"
        class="fav-btn" 
        :class="{ 'is-active': isFav }"
        @click="store.toggleFavourite(pokemon)"
        title="Ajouter aux favoris"
      >
        {{ isFav ? '★' : '☆' }}
      </button>

      <button class="close-btn" @click="$emit('close')">&times;</button>

      <div class="image-container">
        <div class="glow-effect" :style="{ background: `radial-gradient(circle, ${mainColor}66 0%, transparent 70%)` }"></div>
        <img :src="pokemon.sprites.regular" :alt="pokemon.name.fr" class="pokemon-img" />
      </div>

      <div class="info-section">
        <h2 class="pokemon-name">{{ pokemon.name.fr }}</h2>
        <div class="types-row">
          <span v-for="t in pokemon.types" :key="t.name" 
                class="type-badge" :style="{ backgroundColor: typeColors[t.name] || '#444' }">
            {{ t.name }}
          </span>
        </div>
      </div>
      
      <hr class="divider" />

      <div class="stats-grid">
        <div v-for="(val, stat) in pokemon.stats" :key="stat" class="stat-item">
          <div class="stat-info">
            <span class="stat-label">{{ stat.replace('_', ' ').toUpperCase() }}</span>
            <span class="stat-value">{{ val }}</span>
          </div>
          <div class="stat-bar-bg">
            <div class="stat-bar-fill" 
                 :style="{ width: getStatWidth(val), backgroundColor: mainColor }">
            </div>
          </div>
        </div>
      </div>

      <div class="action-footer">
        <router-link 
          :to="`/pokemon/${pokemon.pokedex_id}`" 
          class="details-link"
          @click="$emit('close')"
        >
          En savoir plus
          <span class="icon">→</span>
        </router-link>
      </div>
      
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  display: flex; justify-content: center; align-items: center;
  z-index: 100;
  padding: 20px;
}

.modal-content {
  background: var(--type-bg);
  color: white;
  padding: 35px;
  border-radius: 30px;
  position: relative;
  max-width: 450px;
  width: 100%;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  transition: all 0.4s ease;
  text-align: center;
}

/* Boutons du haut */
.close-btn, .fav-btn {
  position: absolute; top: 15px;
  width: 35px; height: 35px; border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(0, 0, 0, 0.2);
  color: white; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.3s ease;
  z-index: 10;
}

.close-btn { right: 15px; font-size: 1.5rem; }
.fav-btn { left: 15px; font-size: 1.2rem; color: #ccc; }

.close-btn:hover, .fav-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

.fav-btn.is-active {
  color: #ffcb05;
  text-shadow: 0 0 8px rgba(255, 203, 5, 0.6);
}

/* Image */
.image-container {
  position: relative;
  margin-bottom: 20px;
  height: 160px;
  display: flex; justify-content: center; align-items: center;
}

.pokemon-img {
  width: 160px;
  filter: drop-shadow(0 10px 20px rgba(0,0,0,0.3));
  z-index: 2;
}

.glow-effect {
  position: absolute;
  width: 200px; height: 200px;
  filter: blur(25px);
  z-index: 1;
}

/* Texte et Badges */
.pokemon-name { font-size: 2.2rem; margin: 0; font-weight: 800; text-transform: capitalize; }
.types-row { display: flex; justify-content: center; gap: 10px; margin-top: 10px; }
.type-badge {
  padding: 4px 12px; border-radius: 10px;
  font-size: 0.75rem; font-weight: bold; text-transform: uppercase;
}

.divider {
  border: 0; height: 1px;
  background: linear-gradient(to right, transparent, rgba(255,255,255,0.2), transparent);
  margin: 25px 0;
}

/* Statistiques */
.stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: left; }
.stat-info { display: flex; justify-content: space-between; margin-bottom: 5px; font-size: 0.7rem; font-weight: 800; }
.stat-bar-bg { background: rgba(255, 255, 255, 0.1); height: 8px; border-radius: 10px; }
.stat-bar-fill { height: 100%; border-radius: 10px; transition: width 0.8s ease; box-shadow: 0 0 10px var(--type-color); }

/* Footer Action */
.action-footer { margin-top: 30px; display: flex; justify-content: center; }
.details-link {
  display: flex; align-items: center; gap: 10px;
  background: var(--type-color); color: white; text-decoration: none;
  padding: 12px 24px; border-radius: 15px; font-weight: 800;
  font-size: 0.9rem; text-transform: uppercase; transition: 0.3s;
}

.details-link:hover { transform: translateY(-3px); filter: brightness(1.1); box-shadow: 0 8px 20px rgba(0,0,0,0.3); }
</style>