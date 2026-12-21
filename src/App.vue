<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { useCatalogStore } from './stores/catalog'

const catalog = useCatalogStore()
catalog.loadPets()
</script>

<template>
  <div class="page">
    <AppHeader />
    <RouterLink class="donate-btn page__donate-btn" to="/checkout">
      <span class="donate-btn__icon" aria-hidden="true">♥</span> Помочь приюту
    </RouterLink>
    <RouterView />
    <AppFooter />
  </div>
</template>
