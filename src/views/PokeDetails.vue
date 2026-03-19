<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const pokemon = ref(null);
const loading = ref(true);

const typeColors = {
  Acier: '#BBC5C4', Combat: '#A55239', Dragon: '#8859D5', Eau: '#2980EF',
  Électrik: '#FAC000', Fée: '#E29FE6', Feu: '#E72324', Glace: '#74CFC0',
  Insecte: '#8DB321', Normal: '#A5A5A5', Plante: '#7DB01E', Poison: '#9553CD',
  Psy: '#F05F98', Roche: '#B0AA82', Sol: '#AD8C44', Spectre: '#705898',
  Ténèbres: '#4F4747', Vol: '#79A4FF'
};

onMounted(async () => {
  try {
    // On récupère le Pokémon spécifique via l'ID de l'URL
    const res = await fetch(`https://tyradex.app/api/v1/pokemon/${route.params.id}`);
    const data = await res.json();
    pokemon.value = data;
  } catch (err) {
    console.error("Erreur de chargement :", err);
  } finally {
    loading.value = false;
  }
});

const mainColor = computed(() => {
  return pokemon.value ? (typeColors[pokemon.value.types[0].name] || '#444') : '#444';
});
</script>

<template>
  <div v-if="loading" class="loader">Chargement du Pokémon...</div>

  <div v-else-if="pokemon" class="details-page" :style="{ '--poke-color': mainColor }">
    <button @click="router.push('/')" class="back-btn">← Retour au Pokédex</button>

    <div class="main-card">
      <div class="visual-section">
        <div class="image-bg"></div>
        <img :src="pokemon.sprites.regular" :alt="pokemon.name.fr" />
        <h1>{{ pokemon.name.fr }}</h1>
        <div class="types">
          <span v-for="t in pokemon.types" :key="t.name" 
                :style="{ background: typeColors[t.name] }" class="type-tag">
            {{ t.name }}
          </span>
        </div>
      </div>

      <div class="content-section">
        <div class="stats-box">
          <h3>Statistiques de base</h3>
          <div v-for="(val, stat) in pokemon.stats" :key="stat" class="stat-line">
            <span class="label">{{ stat.toUpperCase() }}</span>
            <div class="bar-container">
              <div class="bar-fill" :style="{ width: (val/1.5) + '%', background: mainColor }"></div>
            </div>
            <span class="value">{{ val }}</span>
          </div>
        </div>

        <div class="extra-details">
          <h3>Informations complémentaires</h3>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Taille</span>
              <span class="info-val">{{ pokemon.height || 'Inconnue' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Poids</span>
              <span class="info-val">{{ pokemon.weight || 'Inconnu' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Génération</span>
              <span class="info-val">{{ pokemon.generation }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Rang National</span>
              <span class="info-val">#{{ pokemon.pokedex_id }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.details-page {
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;
}

.back-btn {
  background: none; border: none; color: #666; cursor: pointer;
  font-weight: bold; margin-bottom: 20px; transition: color 0.3s;
}
.back-btn:hover { color: var(--poke-color); }

.main-card {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  background: white;
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0,0,0,0.1);
}

/* Section Visuelle */
.visual-section {
  background: linear-gradient(180deg, #fff 0%, var(--poke-color) 200%);
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.visual-section img { width: 250px; filter: drop-shadow(0 10px 20px rgba(0,0,0,0.2)); }

/* Section Stats & Infos */
.content-section { padding: 40px; }

.stat-line {
  display: flex; align-items: center; gap: 15px; margin-bottom: 12px;
}
.label { width: 80px; font-size: 0.7rem; font-weight: 800; color: #999; }
.bar-container { flex: 1; height: 8px; background: #eee; border-radius: 4px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 4px; }
.value { font-weight: bold; width: 30px; text-align: right; }

.extra-details {
  margin-top: 30px;
  padding-top: 30px;
  border-top: 1px solid #eee;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 15px;
}

.info-item { display: flex; flex-direction: column; }
.info-label { font-size: 0.8rem; color: #999; font-weight: bold; }
.info-val { font-size: 1.1rem; font-weight: bold; color: #333; }

.type-tag {
  padding: 5px 15px; border-radius: 20px; color: white;
  font-weight: bold; font-size: 0.8rem; margin: 5px;
}

@media (max-width: 768px) {
  .main-card { grid-template-columns: 1fr; }
}
</style>