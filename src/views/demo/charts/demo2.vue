<template>
    <q-container :cardMode="getCardMode()">
        <div class="echart-style">
            <el-space direction="vertical">
                <el-card shadow="hover">
                    <q-echarts height="400px" :option="state.klineOption">
                    </q-echarts>
                </el-card>

            </el-space>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="testCharts2">
	import { computed, reactive } from 'vue';
    import { getCardMode } from '/@/utils/common';
    import { klineOption } from './kline';

    const state = reactive({
        klineOption,
    });

</script>

<style scoped lang="scss">
.echart-style {
    padding: 0 15px;
    .el-card {
        width: 800px;
    }
}
</style>