<script setup>
import { ref, onMounted, computed } from 'vue';
import PokemonCard from './components/PokemonCard.vue';
import PokemonModal from './components/PokemonModal.vue';

const pokemons = ref([]);
const searchQuery = ref('');
const selectedType = ref(''); // <--- Nouveau : Stocke le type choisi
const selectedPokemon = ref(null);
const loading = ref(true);

// Liste des types pour le menu déroulant
const allTypes = [
  "Acier", "Combat", "Dragon", "Eau", "Électrik", "Fée", "Feu", "Glace", 
  "Insecte", "Normal", "Plante", "Poison", "Psy", "Roche", "Sol", "Spectre", "Ténèbres", "Vol"
];

onMounted(async () => {
  try {
    const res = await fetch('https://tyradex.app/api/v1/pokemon');
    const data = await res.json();
    pokemons.value = data.filter(p => p.pokedex_id !== 0);
  } catch (err) {
    console.error("Erreur :", err);
  } finally {
    loading.value = false;
  }
});

// Filtrage combiné (Nom + Type)
const filteredPokemons = computed(() => {
  return pokemons.value.filter((p) => {
    const matchesName = p.name.fr.toLowerCase().includes(searchQuery.value.toLowerCase());
    
    // Si selectedType est vide, on affiche tout. Sinon, on vérifie si le type est présent.
    const matchesType = selectedType.value === '' || 
                        p.types.some(t => t.name === selectedType.value);
    
    return matchesName && matchesType;
  });
});

const typeColors = {
  Acier: '#BBC5C4',
  Combat: '#A55239',
  Dragon: '#8859D5',
  Eau: '#2980EF',
  Électrik: '#FAC000',
  Fée: '#E29FE6',
  Feu: '#E72324',
  Glace: '#74CFC0',
  Insecte: '#8DB321',
  Normal: '#A5A5A5',
  Plante: '#7DB01E',
  Poison: '#9553CD',
  Psy: '#F05F98',
  Roche: '#B0AA82',
  Sol: '#AD8C44',
  Spectre: '#705898',
  Ténèbres: '#4F4747',
  Vol: '#79A4FF'
};

// On crée un style dynamique pour le sélecteur
const selectStyle = computed(() => {
  const color = typeColors[selectedType.value];
  if (!color) return { borderLeft: '8px solid #ccc' }; // Style par défaut (gris)
  
  return {
    borderLeft: `8px solid ${color}`,
    backgroundColor: `${color}10`, // Un fond très léger
    color: color,
    fontWeight: 'bold'
  };
});
</script>

<template>
  <div class="app-container">
    <header class="header">
      <h1 class="title">Pokédex <span>National</span></h1>
      
      <div class="search-wrapper">
        <div class="controls">
  <input 
    v-model="searchQuery" 
    type="text" 
    placeholder="Rechercher un Pokémon..." 
    class="search-bar"
  />

  <select 
    v-model="selectedType" 
    class="type-filter"
    :style="selectStyle"
  >
    <option value="">Tous les types</option>
    <option 
      v-for="type in allTypes" 
      :key="type" 
      :value="type"
      :style="{ color: typeColors[type] }"
    >
      {{ type }}
    </option>
  </select>
</div>

        <div v-if="loading" class="loader-text">Chargement...</div>
        <p v-if="filteredPokemons.length === 0 && !loading" class="no-result">
          Aucun Pokémon ne correspond à cette recherche.
        </p>
      </div>
    </header>

    <main class="grid-container">
      <PokemonCard 
        v-for="p in filteredPokemons" 
        :key="p.pokedex_id" 
        :pokemon="p"
        @click="selectedPokemon = p"
      />
    </main>

    <Transition name="modal-fade">
      <PokemonModal 
        v-if="selectedPokemon" 
        :pokemon="selectedPokemon" 
        @close="selectedPokemon = null"
      />
    </Transition>
  </div>
</template>

<style>
:root {
  --bg-app: #f5f7fa;
  --primary: #ff3f34;
}

body { 
  color : #333;
  background-color: var(--bg-app);
  margin: 0;
  background-color: var(--bg-app);
  font-family: 'Inter', sans-serif;
}

.app-container {
  padding: 50px 20px;
}

/* Titre stylisé */
.title {
  font-size: 3.5rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -2px;
  margin-bottom: 10px;
}

/* Grille ultra-flexible */
.grid-container {
  display: grid;
  max-width: 1400px;
  margin: 40px auto;
  /* Réglage de la largeur minimale des cartes à 220px pour qu'elles soient plus lisibles */
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 30px;
}

/* Barre de recherche "Glassmorphism" */
.search-bar {
  width: 100%;
  max-width: 600px;
  border: 1px solid rgba(255,255,255,0.3);
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  padding: 20px 30px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  font-size: 1.1rem;
  transition: all 0.4s ease;
}

.search-bar:focus {
  transform: translateY(-3px);
  box-shadow: 0 15px 35px rgba(255, 63, 52, 0.2);
}

/* Style pour tes futures cartes (à appliquer dans PokemonCard.vue si possible) */
.pokemon-card {
  background: white;
  border-radius: 24px;
  padding: 25px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.03);
  border: 1px solid transparent;
  transition: all 0.3s ease;
}

.pokemon-card:hover {
  border-color: var(--primary);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

.controls {
  display: flex;
  gap: 15px;
  justify-content: center;
  max-width: 800px;
  margin: 0 auto;
}

.type-filter {
  padding: 15px 20px;
  border-radius: 20px;
  border: 1px solid rgba(0,0,0,0.1);
  background: white;
  font-family: 'Inter', sans-serif;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  transition: all 0.3s ease; /* Transition fluide pour le changement de couleur */
  min-width: 160px;
  outline: none;
}

/* On enlève la bordure bleue par défaut du navigateur au focus */
.type-filter:focus {
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}

/* On ajuste la barre de recherche pour qu'elle ne prenne plus toute la largeur seule */
.search-bar {
  flex: 1; 
  /* Le reste de tes styles .search-bar reste identique */
}
</style>