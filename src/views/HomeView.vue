<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import ItemList from '../components/ItemList.vue'
import { useCatalogStore } from '../stores/catalog'
import { useShelterStore } from '../stores/collection'

const { pets } = storeToRefs(useCatalogStore())
const shelter = useShelterStore()
const { favorites } = storeToRefs(shelter)
const router = useRouter()
const route = useRoute()
const popularPets = computed(() => pets.value.filter(pet => !pet.isAdopted).slice(0, 3))

function openAdoptionForm(id) {
  router.push({ name: 'checkout', query: { pet: id } })
}
</script>

<template>
<main class="main page__main">
<section v-if="route.query.submitted === '1'" class="section main__section" role="status">
  Анкета сохранена. Спасибо, что хотите помочь питомцу!
</section>
<section class="section main__section">
<h2 class="section__title">О нашем приюте</h2>
<p class="section__text">
          Мы верим, что у каждого животного должен быть свой человек. В нашем
          приюте живут собаки и кошки, которые по разным причинам остались без
          хозяев. Мы ухаживаем за ними, кормим, лечим и очень ждем, когда они
          встретят свою семью.
        </p>
<p class="section__text">
          Приют работает с <time datetime="2015">2015 года</time>. Мы забираем
          кошек и собак с улицы, лечим их и ищем новый дом. За всё время дом
          нашли больше 1200 животных.
        </p>
</section>
<section class="section main__section">
<h2 class="section__title">Чем мы занимаемся</h2>
<div class="info-list section__info-list">
<article class="info-card info-list__item">
<h3 class="info-card__title">Спасение животных</h3>
<p class="info-card__text">
              Забираем животных с улицы, лечим травмы и социализируем.
            </p>
</article>
<article class="info-card info-list__item">
<h3 class="info-card__title">Поиск дома</h3>
<p class="info-card__text">
              Общаемся с людьми, которые хотят забрать питомца, и заключаем
              договор.
            </p>
</article>
<article class="info-card info-list__item">
<h3 class="info-card__title">Просвещение</h3>
<p class="info-card__text">
              Рассказываем, как правильно обращаться с животными и ухаживать за
              ними.
            </p>
</article>
</div>
</section>
<section class="section main__section">
<h2 class="section__title">Куда перейти</h2>
<ul class="nav-guide section__list">
<li class="nav-guide__item">
<RouterLink class="nav-guide__link" to="/catalog">Каталог питомцев</RouterLink>
            — тут все животные
          </li>
<li class="nav-guide__item">
<RouterLink class="nav-guide__link" to="/pet/1">Карточка питомца</RouterLink> —
            подробно про одного
          </li>
<li class="nav-guide__item">
<RouterLink class="nav-guide__link" to="/collection">Хочу забрать</RouterLink> —
            ваш список выбранных
          </li>
<li class="nav-guide__item">
<RouterLink class="nav-guide__link" to="/checkout">Анкета опекуна</RouterLink> —
            форма для желающих
          </li>
</ul>
</section>
<section class="section main__section">
  <h2 class="section__title">Питомцы, которые ищут дом</h2>
  <ItemList :items="popularPets" :favorites="favorites"
    @toggle-favorite="shelter.toggleFavorite" @open-adoption-form="openAdoptionForm" />
  <RouterLink class="button button_secondary" to="/catalog">Все питомцы</RouterLink>
</section>
</main>
<aside aria-label="Информация для волонтёров" class="aside page__aside">
<h2 class="aside__title">Волонтёрам</h2>
<p class="aside__text">
        Нам нужны волонтёры: выгул собак, уборка вольеров, фотосъёмка. Пишите
        сюда:
        <a class="aside__link" href="mailto:volunteer@verny-drug.ru">volunteer@verny-drug.ru</a>
</p>
</aside>
</template>
