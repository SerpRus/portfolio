<script setup lang="ts">
    import BaseContainer from '@/components/layout/BaseContainer.vue';
    import BaseNavigation from '@/components/common/Navigation/index.vue';

    defineOptions({name: 'BaseHeader'});
</script>

<template>
    <header class="header">
        <BaseContainer>
            <BaseNavigation />
        </BaseContainer>
    </header>
</template>
