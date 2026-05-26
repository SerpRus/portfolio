<script setup lang="ts">
    import { RouterView } from 'vue-router';

    import BaseHeader from '@/components/common/Header/index.vue';
</script>

<template>
    <BaseHeader />

    <section id="main" class="section">
        main
    </section>

    <section id="about-me" class="section">
        about-me
    </section>

    <section id="skills" class="section">
        skills
    </section>

    <section id="portfolio" class="section">
        portfolio
    </section>

    <section id="contacts" class="section">
        contacts
    </section>

    <RouterView />
</template>

<style lang="scss">
    .section {
        padding: rem(300px) 0;

        border: rem(1px) solid blue;
    }
</style>
