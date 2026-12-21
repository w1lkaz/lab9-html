import { defineStore } from 'pinia'
import { useCatalogStore } from './catalog'

export const useShelterStore = defineStore('shelter', {
  state: () => ({
    favorites: JSON.parse(localStorage.getItem('lab9-favorites') || '[]'),
    applications: JSON.parse(localStorage.getItem('lab9-applications') || '[]')
  }),
  getters: {
    favoriteCount: state => state.favorites.length,
    selectedPets: state => useCatalogStore().pets.filter(
      pet => state.favorites.includes(pet.id))
  },
  actions: {
    toggleFavorite(id) {
      if (this.favorites.includes(id)) this.removeFavorite(id)
      else this.favorites.push(id)
    },
    removeFavorite(id) {
      this.favorites = this.favorites.filter(value => value !== id)
    },
    clearCollection() {
      this.favorites = []
    },
    submitAdoptionForm(form) {
      const pet = useCatalogStore().getById(form.petId)
      if (!pet || pet.isAdopted) return false
      this.applications.push({
        id: Date.now(),
        petId: pet.id,
        pet: pet.name,
        date: form.date
      })
      return true
    }
  }
})

export function subscribeToCollection(store) {
  store.$subscribe((mutation, state) => {
    localStorage.setItem('lab9-favorites', JSON.stringify(state.favorites))
    localStorage.setItem('lab9-applications', JSON.stringify(state.applications))
  }, { detached: true })
}
