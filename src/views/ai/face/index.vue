<template>
    <q-container :cardMode="getCardMode()">
        <el-tabs v-model="activePage" class="face-content-style">
            <el-tab-pane label="人脸识别" name="identify">
                <PageIdentify />
            </el-tab-pane>
            <el-tab-pane label="人脸采集" name="enter">
                <PageEnter />
            </el-tab-pane>
        </el-tabs>
    </q-container>
</template>

<script setup lang="ts" name="ai_face">
	import { ref, defineAsyncComponent } from 'vue';
	import { getCardMode } from '/@/utils/common';

	const PageEnter = defineAsyncComponent(() => import('./component/enter.vue'));
    const PageIdentify = defineAsyncComponent(() => import('./component/identify.vue'));

	const activePage = ref('identify');
</script>

<style scoped lang="scss">
    .face-content-style {
        :deep(.el-tabs__item) {
            min-width: 100px;
        }
    }
</style>
