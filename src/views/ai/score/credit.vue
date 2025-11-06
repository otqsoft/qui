<template>
    <q-container :cardMode="getCardMode()" class="credit-container">
        <el-container>
            <el-aside width="520px">
                <el-form ref="ruleFormRef" :model="state.form" :rules="state.rules" label-width="50px">
                    <el-form-item label="数据" prop="list">
                        <q-form-table ref="table" v-model="state.form.list" :addTemplate="state.addTemplate" drag-sort placeholder="暂无数据">
                            <el-table-column prop="val" label="变量" width="180">
                                <template #default="scope">
                                    <el-select v-model="scope.row.val" placeholder="请选择">
                                        <el-option v-for="item in state.typeDic" :key="item.value" :label="item.label" :value="item.value"></el-option>
                                    </el-select>
                                </template>
                            </el-table-column>

                            <el-table-column prop="score" label="得分">
                                <template #default="scope">
                                    <el-input-number v-model="scope.row.score" :precision="2" :step="0.01"></el-input-number>
                                </template>
                            </el-table-column>
                        </q-form-table>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="submitForm">评分</el-button>
                        <el-button @click="resetForm">重置</el-button>
                    </el-form-item>
                </el-form>
            </el-aside>

            <el-container v-loading="state.loading" class="credit-container-result">
                <el-result
                    icon="success"
                    title="评分结果"
                >
                    <template #extra>
                        <h2>{{ state.score }}</h2>
                    </template>
                </el-result>
            </el-container>
        </el-container>
    </q-container>
</template>

<script setup lang="ts" name="ai_credit">
	import { reactive, ref } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage } from 'element-plus';
		import { getAIFireData, getAIScoreData } from '/@/api/ai';

    const ruleFormRef = ref();
    const state = reactive({
        addTemplate: {
            val: '',
            score: 0
        },
        form: {
            list: [
                { val: 'RevolvingUtilizationOfUnsecuredLines', score: 0.75},
                { val: 'DebtRatio', score: 0.85 },
                { val: 'MonthlyIncome', score: 8000 },
                { val: 'NumberOfOpenCreditLinesAndLoans', score: 0 },
                { val: 'NumberRealEstateLoansOrLines', score: 3 },
                { val: 'NumberOfTimes90DaysLate', score: 0 },
                { val: 'NumberOfDependents', score: 3 },
            ]
        },
        typeDic: [
            { label: "可用额度比值", value: "RevolvingUtilizationOfUnsecuredLines" },
            { label: "负债率", value: "DebtRatio" },
            { label: "月收入", value: "MonthlyIncome" },
            { label: "信贷数量", value: "NumberOfOpenCreditLinesAndLoans" },
            { label: "固定资产贷款量", value: "NumberRealEstateLoansOrLines" },
            { label: "逾期30-59天笔数", value: "NumberOfTime30-59DaysPastDueNotWorse" },
            { label: "逾期60-89天笔数", value: "NumberOfTime60-89DaysPastDueNotWorse" },
            { label: "逾期90天笔数", value: "NumberOfTimes90DaysLate" },
            { label: "家属数量", value: "NumberOfDependents" },
            { label: "年龄", value: "age" },
        ],
        rules: {
        },
        loading: false,
        param: {
            kind: 1001,
            data: [] as any
        },
        score: 0
    });

    const submitForm = () => {
        ruleFormRef.value.validate((valid: boolean) => {
            if(valid){
                state.loading = true;
                state.param.data = [];
                let v = {} as any;
                state.form.list.forEach((item : any) => {
                    v[item['val']] = item['score'];
                })
                state.param.data.push({...v});

                // console.log("888", state.param);
                getAIScoreData(state.param).then((res) => {
                    console.log("score", res);

                    let data = res.data ?? [];
                    if(data.length > 0){
                    	state.score = data[0]['score'];
                    }
                    state.loading = false;
                });

                setTimeout(() => {
                    state.loading = false;
                }, 3000);
            }else{
                return false;
            }
        })
    };

    const resetForm = () => {
        ruleFormRef.value.resetFields();
    };

</script>

<style scoped lang="scss">
    .credit-container {
        &-result {
            padding: 15px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        h2 {
            font-size: 48px;
            font-weight: bold;
            color: var(--el-color-primary);
        }
    }
</style>