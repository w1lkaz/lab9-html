import { defineStore } from 'pinia'
import initialPets from '../pets.js'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    pets: [],
    isLoading: false,
    error: ''
  }),
  getters: {
    getById: state => id => state.pets.find(pet => pet.id === Number(id))
  },
  actions: {
    async loadPets() {
      this.isLoading = true
      this.error = ''
      try {
        this.pets = await Promise.resolve(initialPets)
      } catch (error) {
        this.error = 'Не удалось загрузить питомцев'
      } finally {
        this.isLoading = false
      }
    }
  }
})
