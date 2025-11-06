<template>
    <q-container :cardMode="getCardMode()">
        <div class="echart-style">
            <el-row :gutter="15">
                <el-col
                        :xs="24"
                        :sm="12"
                        :md="12"
                        :lg="12"
                        :xl="12"
                        v-for="(v, k) in state.options"
                        :key="k"
                >
                    <el-card shadow="hover">
                        <q-echarts height="300px" :option="v.option">
                        </q-echarts>
                    </el-card>
                </el-col>
            </el-row>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="testCharts1">
	import { computed, reactive } from 'vue';
    import { getCardMode } from '/@/utils/common';
    import { barOption, lineOption, areaOption, pieOption, radarOption, gradeOption, speedOption, lineAndBarOption, funnelOption, nancyOption } from './mock';

    const state = reactive({
        options: [
            {'title': 'bar',    'option': barOption},
            {'title': 'line',   'option': lineOption},
            {'title': 'linebar','option': lineAndBarOption},
            {'title': 'area',   'option': areaOption},
            {'title': 'pie',    'option': pieOption},
            {'title': 'radar',  'option': radarOption},
            {'title': 'kline',  'option': nancyOption},
            {'title': 'funnel', 'option': funnelOption},
            {'title': 'grade',  'option': gradeOption},
            {'title': 'speed',  'option': speedOption},
        ]
    });

</script>

<style scoped lang="scss">
.echart-style {
    padding: 0 15px;
    .el-col{
        margin-bottom: 15px;
    }
}
</style>