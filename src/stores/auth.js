import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)

  function toggleAuthentication() {
    isAuthenticated.value = !isAuthenticated.value
  }

  return { isAuthenticated, toggleAuthentication }
})