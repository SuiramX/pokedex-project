<script setup>
import { computed } from 'vue';

const props = defineProps(['pokemon']);

const typeColors = {
  Acier: '#BBC5C4', Combat: '#A55239', Dragon: '#8859D5', Eau: '#2980EF',
  Électrik: '#FAC000', Fée: '#E29FE6', Feu: '#E72324', Glace: '#74CFC0',
  Insecte: '#8DB321', Normal: '#A5A5A5', Plante: '#7DB01E', Poison: '#9553CD',
  Psy: '#F05F98', Roche: '#B0AA82', Sol: '#AD8C44', Spectre: '#705898',
  Ténèbres: '#4F4747', Vol: '#79A4FF'
};

const mainColor = computed(() => {
  const firstType = props.pokemon.types[0]?.name;
  return typeColors[firstType] || '#ffffff';
});

// Génération des variables CSS dynamiques
const cardStyle = computed(() => {
  return {
    '--type-color': mainColor.value,
    '--type-color-bg': `${mainColor.value}10`, // 10% d'opacité
    '--type-color-glow': `${mainColor.value}30`, // 30% d'opacité
  };
});
</script>

<template>
  <div class="card" :style="cardStyle">
    <span class="pokedex-number">#{{ pokemon.pokedex_id.toString().padStart(3, '0') }}</span>
    
    <div class="image-section">
      <div class="type-circle"></div>
      <img :src="pokemon.sprites.regular" :alt="pokemon.name.fr" class="pokemon-sprite" />
    </div>
    
    <div class="card-body">
      <h3 class="pokemon-title">{{ pokemon.name.fr }}</h3>
      
      <div class="type-container">
        <span 
          v-for="t in pokemon.types" 
          :key="t.name" 
          class="type-tag"
          :style="{ backgroundColor: typeColors[t.name] || '#444' }"
        >
          {{ t.name }}
        </span>
      </div>
    </div>
    
    <div class="bottom-accent"></div>
  </div>
</template>

<style scoped>
.card {
  --transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  background: white;
  padding: 24px 16px;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: var(--transition);
  border: 1px solid rgba(0, 0, 0, 0.05);
  cursor: pointer;
  overflow: hidden;
  /* Utilisation de la variable de fond */
  background: linear-gradient(180deg, #ffffff 0%, var(--type-color-bg) 100%);
}

.card:hover {
  transform: translateY(-12px);
  box-shadow: 0 20px 40px var(--type-color-glow);
  border-color: var(--type-color);
}

.pokedex-number {
  position: absolute;
  top: 15px;
  right: 15px;
  font-family: 'Monospace', monospace;
  font-size: 0.8rem;
  font-weight: 800;
  color: var(--type-color);
  opacity: 0.6;
}

.image-section {
  position: relative;
  width: 130px;
  height: 130px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 12px;
}

.type-circle {
  position: absolute;
  width: 100px;
  height: 100px;
  background: var(--type-color);
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.15;
  transition: var(--transition);
}

.card:hover .type-circle {
  opacity: 0.4;
  transform: scale(1.2);
}

.pokemon-sprite {
  width: 100%;
  height: auto;
  z-index: 2;
  filter: drop-shadow(0 8px 12px rgba(0,0,0,0.15));
  transition: var(--transition);
}

.card:hover .pokemon-sprite {
  transform: scale(1.1) rotate(3deg);
}

.pokemon-title {
  margin: 0 0 12px 0;
  font-size: 1.3rem;
  font-weight: 800;
  color: #1a1a1a;
  text-align: center;
}

.type-container {
  display: flex;
  gap: 8px;
  justify-content: center;
}

.type-tag {
  font-size: 0.7rem;
  font-weight: 700;
  color: white;
  padding: 4px 12px;
  border-radius: 50px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.bottom-accent {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 6px;
  background: var(--type-color);
  opacity: 0.3;
  transform: translateY(2px);
  transition: var(--transition);
}

.card:hover .bottom-accent {
  opacity: 1;
  transform: translateY(0);
}
</style>