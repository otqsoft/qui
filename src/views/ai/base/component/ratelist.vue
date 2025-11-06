<template>
    <div class="ratelist-container" v-loading="state.loading">
        <el-header class="ratelist-container-header">
            <el-form :inline="true" :model="state.param" ref="queryRef">
                <el-form-item label="查询日期">
                    <el-date-picker
                            v-model="state.dateRange"
                            type="daterange"
                            unlink-panels
                            placeholder="请选择查询日期"
                            range-separator="-"
                            :shortcuts="state.shortcuts"
                            start-placeholder="开始日期"
                            end-placeholder="结束日期"
                            value-format="YYYY-MM-DD"
                            style="width: 240px"
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" icon="ele-Search" @click="doQueryDataList">查询</el-button>
                </el-form-item>
            </el-form>
        </el-header>

        <el-main>
            <q-table-v2
                ref="tableRef"
                :row-key="tableDict.tableRateDict.rowKey"
                :recordCount="state.total"
                :columns="tableDict.tableRateDict.columns"
                :data="state.dataList"
                :isSerialNo="true"
                :footerVisible="false"
                :isSelection="false"
            >
            </q-table-v2>

            <div class="ratelist-container-chart" v-if="state.dataList.length > 0">
                <q-echarts ref="chartRef" :option="state.options">
                </q-echarts>
            </div>
        </el-main>
    </div>
</template>

<script setup lang="ts" name="ai_rate_list">
	import { reactive } from 'vue';
	import { ElMessage } from 'element-plus';
	import { getAIData } from '/@/api/ai';
    import { tableDict } from '/@/config/dicts/table';
    import { lineOption } from './mock';

	const state = reactive({
		loading: false,
        total: 0,
        dataList: [],
        shortcuts: [
            {
                text: '最近一周',
                value: () => {
                    const end = new Date()
                    const start = new Date()
                    start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
                    return [start, end]
                },
            },
            {
                text: '最近一月',
                value: () => {
                    const end = new Date()
                    const start = new Date()
                    start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
                    return [start, end]
                },
            },
            {
                text: '最近3个月',
                value: () => {
                    const end = new Date()
                    const start = new Date()
                    start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
                    return [start, end]
                },
            },
        ],
        dateRange: null,
		param: {
			kind: 4002,
			bdate: '',
            edate: '',
            money: ['USD', 'EUR', 'GBP', 'HKD', 'KRW', 'THB', 'JPY', 'AUD', 'CAD', 'RUB'],
            chinese: 'N'
		},
        options: lineOption,
	});

	const doQueryDataList = () => {
        state.dataList = [];
	    if(state.dateRange == null){
	    	ElMessage.error("请选择查询日期");
	        return;
        };

        state.loading = true;
        state.param.bdate = <string>state.dateRange[0];
        state.param.edate = <string>state.dateRange[1];
        getAIData(state.param).then((res) => {
            state.dataList = res.data ?? [];
            updateChart();
            state.loading = false;
        });

        setTimeout(() => {
            state.loading = false;
        }, 5000);
    };

	const updateChart = () => {
		state.options.xAxis.data = [];
        state.options.series[0].data = [];
        state.options.series[1].data = [];
        state.options.series[2].data = [];
        state.dataList.forEach((item: any) => {
            state.options.xAxis.data.push(item.date);
            state.options.series[0].data.push(item.USD);
            state.options.series[1].data.push(item.EUR);
            state.options.series[2].data.push(item.HKD);
        });
    };

</script>

<style scoped lang="scss">
.ratelist-container-chart {
    width: 100%;
    height: 300px;
    padding-top: 50px;
}
</style>
