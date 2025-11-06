<template>
    <div class="back-container">
        <el-switch
                v-model="state.edited"
                size="large"
                inline-prompt
                style="padding-left: 15px; --el-switch-off-color: #ff4949"
                active-text="编辑状态"
                inactive-text="禁止编辑"
        />

        <grid-layout class="back-container-layout"
                     v-model:layout="state.layouts"
                     :col-num="12"
                     :row-height="30"
                     :is-draggable="state.edited"
                     :is-resizable="state.edited"
                     :is-mirrored="false"
                     :vertical-compact="true"
                     :margin="[10, 10]"
                     :use-css-transforms="true"
        >
            <grid-item v-for="item in state.layouts" :x="item.x" :y="item.y" :w="item.w" :h="item.h" :i="item.i" :key="item.i" :static="item.static">
                <el-card shadow="hover" class="w100 h100 back-container-card" :style="state.edited ? state.editStyle:'color: var(--el-color-primary)'">
                    <span class="flex-margin font14">{{ item.i }}</span>
                </el-card>
            </grid-item>
        </grid-layout>
    </div>
</template>

<script setup lang="ts" name="drag-test">
	import { reactive } from 'vue';

    const state = reactive({
        layouts: [
            { x: 0, y: 0, w: 2, h: 3, i: '0', static: true },
            { x: 2, y: 0, w: 4, h: 6, i: '1', static: false },
            { x: 6, y: 0, w: 2, h: 5, i: '2', static: false },
            { x: 6, y: 0, w: 2, h: 3, i: '3', static: false },
            { x: 8, y: 0, w: 2, h: 3, i: '4', static: false },
            { x: 10, y: 0, w: 2, h: 3, i: '5', static: false },
            { x: 0, y: 5, w: 2, h: 3, i: '6', static: false },
        ],
        editStyle: {
            'border-radius':'0!important',
            'background': 'var(--el-color-primary-light-5)',
            'color': 'var(--el-color-white)'
        },
        edited: true,
    });

</script>

<style scoped lang="scss">
    .back-container {
        padding: 5px;
    }
</style>