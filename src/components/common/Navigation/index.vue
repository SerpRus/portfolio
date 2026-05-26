<script setup lang="ts">
    defineOptions({name: 'BaseNavigation'});

    const navigation = [{
        text: 'Главная',
        id: 'main'
    }, {
        text: 'Обо мне',
        id: 'about-me'
    }, {
        text: 'Навыки',
        id: 'skills'
    }, {
        text: 'Портфолио',
        id: 'portfolio'
    }, {
        text: 'Контакты',
        id: 'contacts'
    },];
</script>

<template>
    <nav class="nav">
        <ul class="nav__list">
            <li
                v-for="link in navigation"
                :key="link.id" class="nav__list-item"
            >
                <a
                    class="nav__list-link"
                    :href="`#${link.id}`"
                >{{ link.text }}</a>
            </li>
        </ul>

    </nav>
</template>

<style lang="scss">
    .nav {
        padding: rem(32) 0;

        &__list {
            display: flex;
            justify-content: space-between;

            &-link {
                @include text-props(18px, 22px, 700);

                color: #828282;

                &:hover {
                    color: #070707;
                }
            }
        }
    }
</style>
