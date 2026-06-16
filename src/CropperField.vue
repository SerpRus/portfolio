<script setup lang="ts">
    import {computed, useTemplateRef, ref} from 'vue';

    defineOptions({
        name: 'CropperField',
    });

    const props = defineProps<{
        width: number;
        height: number;
    }>();

    const imgRef = useTemplateRef('imgRef');
    const rectRef = useTemplateRef('rectRef');

    const imgResult = ref<null | string>(null);
    const isMouseDown = ref(false);
    const rectStartPosition = ref<null | {x: number, y: number}>(null);
    const isCreateRect = ref(false);
    const naturalSize = ref<null | {width: number, height: number}>(null);

    const fieldStyle = computed(() => ({
        width: `${props.width}px`,
        height: `${props.height}px`,
    }));

    const hiddenImg = computed(() => !imgResult.value);

    const getCorrectPos = (x: number, y: number) => {
        if (!imgRef.value) {
            return {
                x: `${x }px`,
                y: `${y}px`
            };
        }
        const imgClientRect = imgRef.value.getBoundingClientRect();

        return {
            x: `${x - imgClientRect.left}px`,
            y: `${y - imgClientRect.top}px`
        };
    };

    const onInputChange = (e: Event) => {
        const target = e.target as HTMLInputElement;
        const files = target.files as FileList;
        const reader = new FileReader();

        reader.onload = (readerEvent) => {
            const target = readerEvent.target;

            if (!imgRef.value || !target) {
                return;
            }

            if (typeof target.result === 'string') {
                imgResult.value = target.result;
                imgRef.value.src =  imgResult.value;
            }
        };

        if (files[0]) {
            reader.readAsDataURL(files[0]);
        }
    };

    const onImgMouseDown = (e: MouseEvent) => {
        if (!imgResult.value || isCreateRect.value) {
            return;
        }

        isMouseDown.value = true;

        if (!rectRef.value) {
            return;
        }

        rectStartPosition.value = {
            x: e.x,
            y: e.y,
        };
        const {x, y} = getCorrectPos(e.x, e.y);

        rectRef.value.style.top = y;
        rectRef.value.style.left = x;
    };

    const onImgMouseMove = (e: MouseEvent) => {
        if (!isMouseDown.value || !rectRef.value) {
            return;
        }
        console.log('onImgMouseMove');

        console.log('rectStartPosition.value', rectStartPosition.value);

        const width = e.x - rectStartPosition.value?.x;
        const height = e.y - rectStartPosition.value?.y;

        console.log('width', width);
        console.log('height', height);
        // const {x, y} = getCorrectPos(e.x, e.y);

        rectRef.value.style.width = `${width}px`;
        rectRef.value.style.height = `${height}px`;
    };

    const onImgMouseUp = (e: MouseEvent) => {
        if (!isMouseDown.value) {
            return;
        }

        console.log('onImgMouseUp', e);
        isMouseDown.value = false;
        isCreateRect.value = true;
    };

    const onImageLoad = (e) => {
        console.log(imgRef.value?.naturalWidth);
        console.log(imgRef.value?.naturalHeight);

        naturalSize.value = {
            width: imgRef.value?.naturalWidth,
            height: imgRef.value?.naturalHeight,
        };
    };
</script>

<template>
    <div class="cropper-field" :style="fieldStyle"
         @mousedown="onImgMouseDown"
         @mousemove="onImgMouseMove"
         @mouseup="onImgMouseUp"
    >
        <input class="cropper-field__input" type="file" @change="onInputChange">

        <img
            v-show="!hiddenImg"
            ref="imgRef"
            class="cropper-field__img"
            src=""
            alt=""
            @dragstart.prevent
            @load="onImageLoad"
        >

        <div ref="rectRef" class="cropper-field__rect">
            <div class="cropper-field__rect-control top-left"></div>
            <div class="cropper-field__rect-control top-right"></div>
            <div class="cropper-field__rect-control bottom-right"></div>
            <div class="cropper-field__rect-control bottom-left"></div>
        </div>
    </div>
</template>

<style lang="scss">
    .cropper-field {
        position: relative;

        margin: 300px;

        border: 1px solid #000;

        &__input {
            position: relative;

            width: 100%;
            height: 100%;

            opacity: 0;
        }

        &__img {
            position: absolute;
            top: 0;
            left: 0;

            width: 100%;
            height: 100%;

            object-fit: contain;
        }

        &__rect {
            position: absolute;

            border: 3px solid green;

            &-control {
                position: absolute;

                width: 20px;
                height: 20px;

                border: 3px solid blue;

                &.top-left,
                &.top-right{
                    top: -10px;
                }

                &.top-left {
                    left: -10px;
                }

                &.top-right{
                    right: -10px;
                }

                &.bottom-left,
                &.bottom-right{
                    bottom: -10px;
                }

                &.bottom-left {
                    left: -10px;
                }

                &.bottom-right{
                    right: -10px;
                }
            }
        }
    }
</style>
