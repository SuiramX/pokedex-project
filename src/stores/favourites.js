import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavouritesStore = defineStore('favourites', () => {
  const favouritePokemons = ref([])

  // Ajoute ou retire un pokemon
  function toggleFavourite(pokemon) {
    const index = favouritePokemons.value.findIndex(p => p.pokedex_id === pokemon.pokedex_id)
    if (index === -1) {
      favouritePokemons.value.push(pokemon)
    } else {
      favouritePokemons.value.splice(index, 1)
    }
  }

  // Vide tout d'un coup
  function clearAll() {
    favouritePokemons.value = []
  }

  return { favouritePokemons, toggleFavourite, clearAll }
})