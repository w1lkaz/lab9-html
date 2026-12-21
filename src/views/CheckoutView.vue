<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import CheckoutForm from '../components/CheckoutForm.vue'
import { useCatalogStore } from '../stores/catalog'
import { useShelterStore } from '../stores/collection'

const route = useRoute()
const router = useRouter()
const { pets, isLoading, error } = storeToRefs(useCatalogStore())
const shelter = useShelterStore()
const available = computed(() => pets.value.filter(pet => !pet.isAdopted))
const selectedId = computed(() => Number(route.query.pet) || 0)

function saveApplication(form) {
  if (shelter.submitAdoptionForm(form)) {
    router.push({ name: 'home', query: { submitted: '1' } })
  }
}
</script>

<template>
<main class="main page__main">
<section class="section main__section">
<h2 class="section__title">Анкета опекуна</h2>
<p class="section__text">Заполните форму, чтобы забрать питомца. Поля со звёздочкой (*) обязательные.</p>
<p v-if="isLoading">Загрузка питомцев...</p>
<p v-else-if="error" role="alert">{{ error }}</p>
<CheckoutForm v-else :key="selectedId" :available="available" :selected-id="selectedId" @submit-application="saveApplication" />
</section>
</main>
<aside aria-label="Порядок рассмотрения анкеты" class="aside page__aside">
<h3 class="aside__title">Что дальше?</h3>
<p class="aside__text">
        После отправки анкеты с вами свяжется куратор в течение двух рабочих дней.
        Решение принимается после личного знакомства с животным.
    </p>
</aside>
</template>
