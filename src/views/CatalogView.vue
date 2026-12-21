<script setup>
import { ref, reactive, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import PageSection from '../components/PageSection.vue'
import FilterBar from '../components/FilterBar.vue'
import ItemList from '../components/ItemList.vue'
import { useCatalogStore } from '../stores/catalog'
import { useShelterStore } from '../stores/collection'

const { pets, isLoading, error } = storeToRefs(useCatalogStore())
const shelter = useShelterStore()
const { favorites, selectedPets, favoriteCount } = storeToRefs(shelter)
const router = useRouter()
const filters = reactive({ search: '', species: '', gender: '', ready: false, sort: '' })
const showCollection = ref(false)

const filteredAndSortedItems = computed(() => {
  const result = pets.value.filter(pet =>
    pet.name.toLowerCase().includes(filters.search.toLowerCase()) &&
    (!filters.species || pet.species === filters.species) &&
    (!filters.gender || pet.gender === filters.gender) &&
    (!filters.ready || (pet.isVaccinated && !pet.isAdopted)))
  if (filters.sort === 'asc') return [...result].sort((a, b) => a.ageMonths - b.ageMonths)
  if (filters.sort === 'desc') return [...result].sort((a, b) => b.ageMonths - a.ageMonths)
  return result
})
const waitingCount = computed(() => filteredAndSortedItems.value.filter(p => !p.isAdopted).length)

function resetFilters() {
  Object.assign(filters, { search: '', species: '', gender: '', ready: false, sort: '' })
}
function openAdoptionForm(id) {
  router.push({ name: 'checkout', query: { pet: id } })
}
</script>

<template>
<main class="main page__main">
    <PageSection>
      <template #header><h2 class="section__title">Наши питомцы</h2></template>
      <p class="section__text">Здесь представлены питомцы приюта и животные, которые уже нашли дом.</p>
      <FilterBar  :model-value="filters" @update:model-value="Object.assign(filters, $event)" @reset="resetFilters" />
      <p>Ожидают пристройства: {{ waitingCount }}</p>
      <button class="button button_secondary" @click="showCollection = !showCollection">{{ showCollection ? 'Скрыть выбранных' : 'Показать выбранных' }}</button>
      <div v-show="showCollection"><p>Выбрано: {{ favoriteCount }}</p><p v-for="pet in selectedPets" :key="pet.id">{{ pet.name }}</p></div>
      <p v-if="isLoading">Загрузка питомцев...</p>
      <p v-else-if="error" role="alert">{{ error }}</p>
      <ItemList v-else :items="filteredAndSortedItems" :favorites="favorites" @toggle-favorite="shelter.toggleFavorite" @open-adoption-form="openAdoptionForm" @reset="resetFilters" />
      <template #footer><p class="section__text">Найдено: {{ filteredAndSortedItems.length }}</p></template>
    </PageSection>
  </main>
<aside aria-label="Полезный совет" class="aside page__aside">
<h2 class="aside__title">Совет</h2>
<p class="aside__text">
        Перед тем как забрать животное, лучше приехать в приют
        и познакомиться с ним лично.
    </p>
</aside>
</template>
