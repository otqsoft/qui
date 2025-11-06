<template>
    <q-container :cardMode="getCardMode()">
        <div class="statistic-style">
            <el-row :gutter="15">
                <el-col :lg="6">
                    <el-card shadow="hover">
                        <q-statistic title="标题" value="20000" prefix="¥" suffix="元" description="描述信息" tips="统计数据小部件测试" groupSeparator></q-statistic>
                    </el-card>
                </el-col>

                <el-col :lg="6">
                    <el-card shadow="hover">
                        <q-statistic title="销售额" value="508000" prefix="¥" suffix="元" description="2023年上半年销售金额" groupSeparator>
                            <el-space wrap :size="15">
                                <q-status-indicator pulse type="primary"></q-status-indicator>
                                <q-status-indicator pulse type="success"></q-status-indicator>
                                <q-status-indicator pulse type="warning"></q-status-indicator>
                                <q-status-indicator pulse type="danger"></q-status-indicator>
                                <q-status-indicator type="info"></q-status-indicator>
                            </el-space>
                        </q-statistic>
                    </el-card>
                </el-col>

                <el-col :lg="6">
                    <el-card shadow="hover">
                        <q-statistic title="成交额" value="147000" prefix="¥" suffix="元" description="2023年上半年销售金额" groupSeparator>
                            <el-space wrap :size="15">
                                <q-trend v-model="state.trendValue1" prefix="¥"></q-trend>
                                <q-trend v-model="state.trendValue0"></q-trend>
                                <q-trend v-model="state.trendValue2" suffix="%"></q-trend>
                            </el-space>
                        </q-statistic>
                    </el-card>
                </el-col>

                <el-col :lg="6">
                    <el-card shadow="hover">
                        <q-statistic title="未读消息" value="120" suffix="条" description="未读消息，24小时后自动过期" tips="统计数据小部件测试" groupSeparator></q-statistic>
                    </el-card>
                </el-col>
            </el-row>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="testTrend">
	import { computed, reactive } from 'vue';
    import { getCardMode } from '/@/utils/common';

    const state = reactive({
        trendValue0: 0,
        trendValue1: 8.8,
        trendValue2: -2.5
    });

</script>

<style scoped lang="scss">
.statistic-style {
    padding: 0 15px;
    .el-col{
        margin-bottom: 15px;
    }
}
</style>