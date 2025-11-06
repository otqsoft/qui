<template>
    <q-container :cardMode="getCardMode()" class="back-container">
        <el-tabs v-model="activePage" >
            <el-tab-pane label="布局" name="layout">
                <LayotTest />
            </el-tab-pane>
            <el-tab-pane label="拆分" name="split">
                <SplitTest />
            </el-tab-pane>
            <el-tab-pane label="拖拽" name="drag">
                <DragTest />
            </el-tab-pane>
            <el-tab-pane label="瀑布屏" name="water">
                <WaterView />
            </el-tab-pane>
            <el-tab-pane label="tagsView" name="tags">
                <TagsView />
            </el-tab-pane>
            <el-tab-pane label="websocket" name="socket">
                <Websocket />
            </el-tab-pane>
<!--            <el-tab-pane label="文心一言接口测试" name="wx">-->
<!--                <WX />-->
<!--            </el-tab-pane>-->
            <el-tab-pane label="其它" name="other">
                <OtherTest />
            </el-tab-pane>
            <el-tab-pane label="测试页" name="page">
                <PageTest />
            </el-tab-pane>
        </el-tabs>
    </q-container>
</template>

<script setup lang="ts" name="test">
	import { ref } from 'vue';
    import { getCardMode } from '/@/utils/common';
    import LayotTest from './component/layout.vue';
    import OtherTest from './component/other.vue';
    import SplitTest from './component/splitpanes.vue';
    import DragTest from './component/draglayout.vue';
    import TagsView from './component/tagsview.vue';
    import WaterView from './component/waterfall.vue';
    import Websocket from './component/websocket.vue';
    import PageTest from './component/page.vue';
    // import WX from './component/wx.vue';

    const activePage = ref('layout');

</script>

<style scoped lang="scss">
    .back-container {
        :deep(.el-tabs__item) {
            min-width: 100px;
        }
        :deep(.el-tabs__header) {
            margin: 0 !important;
        }
    }
</style>