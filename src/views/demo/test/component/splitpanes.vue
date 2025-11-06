<template>
    <div class="back-container">
        <splitpanes horizontal style="height: 400px; margin-bottom: 15px">
            <pane>
                <splitpanes>
                    <pane>
                        <span>1</span>
                    </pane>
                    <pane>
                        <span>2</span>
                    </pane>
                    <pane>
                        <span>3</span>
                    </pane>
                </splitpanes>
            </pane>
            <pane>
                <span>4</span>
            </pane>
        </splitpanes>

        <splitpanes class="default-theme" @resize="paneSize = $event[0].size" style="height: 300px">
            <pane :size="32"> 1 </pane>
            <pane :size="36">
                <splitpanes class="default-theme" :horizontal="true">
                    <pane :size="100"> 2 </pane>
                    <pane :size="100"> 3 </pane>
                </splitpanes>
            </pane>
            <pane :size="32"> 4 </pane>
        </splitpanes>
    </div>
</template>

<script setup lang="ts" name="split-test">
	import { reactive } from 'vue';
	import { Splitpanes, Pane } from 'splitpanes';
	import 'splitpanes/dist/splitpanes.css';

    const state = reactive({
        paneSize: 50,
    });

</script>

<style scoped lang="scss">
    .back-container {
        padding: 15px;
    }

    .default-theme {
        .splitpanes__pane {
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            font-size: 70px;
            color: var(--el-color-primary);
            border: 1px solid var(--el-color-primary-light-5);
            background-color: var(--el-color-primary-light-5) !important;
            box-shadow: none;
        }
    }

    .splitpanes {
        /*background: linear-gradient(45deg, var(--el-color-primary), var(--el-color-primary-light-9), var(--el-color-primary-light-5), var(--el-color-primary-light-2));*/
        background-image: url('/@/assets/lock.jpg');

        &__pane {
            box-shadow: 0 0 5px var(--next-color-dark-hover) inset;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 70px;
            color: var(--el-color-primary);
        }

        &--vertical > &__splitter {
            min-width: 7px;
            background: linear-gradient(90deg, #ccc, #111);
        }

        &--horizontal > &__splitter {
            min-height: 7px;
            background: linear-gradient(#ccc, #111);
        }
    }

</style>