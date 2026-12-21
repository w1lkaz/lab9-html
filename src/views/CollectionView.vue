<script setup>
import { storeToRefs } from 'pinia'
import { useShelterStore } from '../stores/collection'

const shelter = useShelterStore()
const { selectedPets, favoriteCount, applications } = storeToRefs(shelter)
</script>

<template>
<main class="main page__main">
<section class="section main__section">
<h2 class="section__title">Список «Хочу забрать»</h2>
<p class="section__text">
          Тут животные, которых вы добавили в избранное.
        </p>
<div class="table-wrap">
<table class="data-table section__table">
<caption class="data-table__caption">
              Выбранные питомцы
            </caption>
<thead class="data-table__head">
<tr class="data-table__row">
<th class="data-table__th" scope="col">Вид</th>
<th class="data-table__th" scope="col">Кличка</th>
<th class="data-table__th" scope="col">Возраст</th>
<th class="data-table__th" scope="col">Действие</th>
</tr>
</thead>
<tbody class="data-table__body"><tr v-for="pet in selectedPets" :key="pet.id"><td class="data-table__td">{{ pet.species }}</td><td class="data-table__td"><RouterLink :to="{ name: 'detail', params: { id: pet.id } }">{{ pet.name }}</RouterLink></td><td class="data-table__td">{{ pet.ageMonths }} мес.</td><td class="data-table__td"><button class="button button_secondary" @click="shelter.removeFavorite(pet.id)">Удалить</button></td></tr><tr v-if="!favoriteCount"><td colspan="4">Список пуст</td></tr></tbody>
<tfoot class="data-table__foot">
<tr class="data-table__row">
<td class="data-table__td data-table__td_footer" colspan="4">
Выбрано питомцев: {{ favoriteCount }}
</td>
</tr>
</tfoot>
</table>
</div>
<button v-if="favoriteCount" class="button button_secondary" @click="shelter.clearCollection">Очистить список</button>
</section>
<section class="section main__section">
<h3 class="section__subtitle">Отправленные анкеты</h3>
<ul><li v-for="application in applications" :key="application.id">{{ application.pet }} — анкета сохранена</li><li v-if="!applications.length">Анкет пока нет.</li></ul>
</section>
</main>
<aside aria-label="Памятка по документам" class="aside page__aside">
<h2 class="aside__title">Документы</h2>
<p class="aside__text">
        Для оформления договора ответственного содержания понадобится паспорт.
      </p>
</aside>
</template>
