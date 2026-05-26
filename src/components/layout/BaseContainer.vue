<script setup lang="ts">
    defineOptions({name: 'BaseContainer'});
</script>

<template>
    <div class="container">
        <slot />
    </div>
</template>

<style lang="scss">
    .container {
        max-width: rem(1000px);
        margin: 0 auto;
        padding: 0 rem(30);
    }
</style>
