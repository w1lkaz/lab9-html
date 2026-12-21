<script setup>
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useShelterStore } from '../stores/collection'

const route = useRoute()
const { favoriteCount } = storeToRefs(useShelterStore())
</script>
<template>
<header class="header page__header">
  <div class="header__container">
    <h1 class="header__title">Приют для животных «Верный друг»</h1>
    <nav aria-label="Основная навигация" class="nav header__nav">
      <ul class="nav__list">
        <li class="nav__item"><RouterLink class="nav__link" to="/" exact-active-class="nav__link_active">Главная</RouterLink></li>
        <li class="nav__item"><RouterLink class="nav__link" to="/catalog" exact-active-class="nav__link_active">Питомцы</RouterLink></li>
        <li class="nav__item"><RouterLink class="nav__link" to="/pet/1" :class="{ nav__link_active: route.name === 'detail' }">Карточка питомца</RouterLink></li>
        <li class="nav__item"><RouterLink class="nav__link" to="/collection" exact-active-class="nav__link_active">Хочу забрать ({{ favoriteCount }})</RouterLink></li>
        <li class="nav__item"><RouterLink class="nav__link" to="/checkout" exact-active-class="nav__link_active">Анкета опекуна</RouterLink></li>
      </ul>
    </nav>
  </div>
</header>
</template>
<style lang="scss" scoped>
@use "../assets/scss/variables" as *;
.header {
    background-color: $color-primary;
    color: #ffffff;
    padding: $gap-lg 0;

    &__container {
        width: 100%;
        padding: 0 $gap-md;
    }

    &__title {
        margin: 0 0 $gap-md;
        font-size: 22px;
        font-weight: 600;

        @media (min-width: 768px) {
            font-size: 26px;
        }
    }
}

// Навигация на Flexbox (Mobile First: колонка -> ряд на планшете)
.nav {
    &__list {
        display: flex;
        flex-direction: column;
        gap: $gap-sm;
        margin: 0;
        padding: 0;
        list-style: none;

        @media (min-width: 768px) {
            flex-direction: row;
            flex-wrap: wrap;
        }
    }

    &__link {
        display: block;
        padding: 8px 14px;
        color: #ffffff;
        text-decoration: none;
        background-color: rgba(255, 255, 255, 0.16);
        border-radius: 6px;
        transition: background-color $transition;

        &:hover {
            background-color: rgba(255, 255, 255, 0.28);
        }

        &:focus-visible {
            outline: 3px solid #ffffff;
            outline-offset: 2px;
        }

        &_active {
            background-color: $bg-card;
            color: $color-primary-dark;
            font-weight: 600;
        }
    }
}

</style>
