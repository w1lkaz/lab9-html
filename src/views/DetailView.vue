<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import StatusBadge from '../components/StatusBadge.vue'
import { useCatalogStore } from '../stores/catalog'
import { useShelterStore } from '../stores/collection'

const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()
const shelter = useShelterStore()
const { isLoading, error } = storeToRefs(catalog)
const { favorites } = storeToRefs(shelter)
const pet = computed(() => catalog.getById(route.params.id))
const gallery = computed(() => pet.value
  ? [pet.value.imageUrl, ...(pet.value.gallery || [])]
  : [])

function openAdoptionForm() {
  router.push({ name: 'checkout', query: { pet: pet.value.id } })
}
</script>

<template>
<main class="main page__main">
  <p v-if="isLoading">Загрузка питомца...</p>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <section v-else-if="!pet" class="section main__section">
    <h2 class="section__title">Питомец не найден</h2>
    <RouterLink class="button button_secondary" to="/catalog">Вернуться в каталог</RouterLink>
  </section>
  <article v-else class="pet-profile main__profile">
    <h2 class="pet-profile__title">{{ pet.name }}</h2>
    <section class="section pet-profile__section">
      <h3 class="section__subtitle">Фотографии</h3>
      <div class="pet-profile__gallery">
        <figure v-for="photo in gallery" :key="photo"
          class="pet-profile__figure pet-profile__figure_gallery">
          <img class="pet-profile__image pet-profile__image_thumb" :src="photo" :alt="pet.name">
          <figcaption class="pet-profile__caption">{{ pet.name }}</figcaption>
        </figure>
      </div>
    </section>
    <section class="section pet-profile__section">
      <h3 class="section__subtitle">История спасения</h3>
      <p class="section__text">{{ pet.history }}</p>
    </section>
    <section class="section pet-profile__section">
      <h3 class="section__subtitle">Характеристики</h3>
      <div class="table-wrap">
        <table class="data-table section__table">
          <caption class="data-table__caption">Основные данные о питомце</caption>
          <thead><tr><th class="data-table__th" scope="col">Параметр</th><th class="data-table__th" scope="col">Значение</th></tr></thead>
          <tbody>
            <tr><th class="data-table__th data-table__th_row" scope="row">Вид</th><td class="data-table__td">{{ pet.species }}</td></tr>
            <tr><th class="data-table__th data-table__th_row" scope="row">Возраст</th><td class="data-table__td">{{ pet.ageMonths }} мес.</td></tr>
            <tr><th class="data-table__th data-table__th_row" scope="row">Пол</th><td class="data-table__td">{{ pet.gender }}</td></tr>
            <tr><th class="data-table__th data-table__th_row" scope="row">Вес</th><td class="data-table__td">{{ pet.weight }} кг</td></tr>
            <tr><th class="data-table__th data-table__th_row" scope="row">Особенности</th><td class="data-table__td">{{ pet.features.join(', ') }}</td></tr>
          </tbody>
        </table>
      </div>
    </section>
    <section class="section pet-profile__section">
      <h3 class="section__subtitle">Медицинский статус</h3>
      <StatusBadge :vaccinated="pet.isVaccinated">
        {{ pet.isVaccinated ? 'Вакцинирован' : 'Не вакцинирован' }}
      </StatusBadge>
      <p v-if="pet.isAdopted">Нашёл дом</p>
      <p v-else-if="pet.isVaccinated">Готов к переезду</p>
      <p v-else>Ожидает вакцинации</p>
    </section>
    <section class="section pet-profile__section">
      <h3 class="section__subtitle">Хотите забрать?</h3>
      <div class="pet-profile__actions">
        <button v-if="!pet.isAdopted" class="button button_primary" @click="openAdoptionForm">
          Заполнить анкету опекуна
        </button>
        <button class="button button_secondary" @click="shelter.toggleFavorite(pet.id)">
          {{ favorites.includes(pet.id) ? 'Убрать из списка' : 'Добавить в список «Хочу забрать»' }}
        </button>
      </div>
    </section>
  </article>
</main>
<aside class="aside page__aside" aria-label="Контакты куратора">
  <h3 class="aside__title">Куратор</h3>
  <p class="aside__text">Волонтёр Анна</p>
  <address class="aside__contacts">Телефон: <a class="aside__link" href="tel:+79990001122">+7 (999) 000-11-22</a></address>
</aside>
</template>
