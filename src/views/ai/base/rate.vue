<template>
    <q-container :cardMode="getCardMode()" class="rate-container" v-loading="state.loading">
        <div class="rate-container-header">
            <el-form :inline="true" :model="state.param" ref="queryRef">
                <el-form-item label="选择币种">
                    <el-select v-model="state.param.money" multiple collapse-tags clearable placeholder="请选择币种" style="width: 240px">
                        <el-option
                                v-for="item in state.options"
                                :key="item.value"
                                :label="item.currency_cn"
                                :value="item.currency_code">
                            <span style="float: left">{{ item.currency_cn }}</span>
                            <span style="float: right; color: rgba(170,170,170,0.5); font-size: 10px">&nbsp;&nbsp;{{ item.cn }}</span>
                            <span style="float: right; color: rgba(170,170,170,0.8); font-size: 12px">{{ item.currency_code }}</span>
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button icon="ele-Search" type="primary" @click="doQueryData">查询</el-button>
                    <el-button icon="ele-Refresh" @click="doUpdateRate">更新今日汇率</el-button>
                </el-form-item>
            </el-form>
            <div class="rate-container-header-money" v-if="state.dataList.length > 0">
                <el-row :gutter="10">
                    <el-col :xs="24" :sm="12" :md="8" :lg="5" :xl="4" class="mb10" v-for="(v, k) in state.dataList" :key="k" >
                        <el-card shadow="hover">
                            <q-statistic :title="v.CName" :value="v.rate" :prefix="v.sign" :description="v.desc" groupSeparator></q-statistic>
                        </el-card>
                    </el-col>
                </el-row>
            </div>
        </div>

        <el-collapse class="rate-container-body">
            <el-collapse-item title="历史汇率查询">
                <RateList></RateList>
            </el-collapse-item>
        </el-collapse>
    </q-container>
</template>

<script setup lang="ts" name="ai_rate">
	import { reactive } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage } from 'element-plus';
	import { getAIData } from '/@/api/ai';
	import { CurrencyDict, getCurrencySign, getCurrencyName } from './money';
	import RateList from './component/ratelist.vue';

	const state = reactive({
		loading: false,
        dataList: [],
        options: CurrencyDict,
		param: {
			kind: 4002,
            money: ['USD', 'EUR', 'HKD', 'KRW'],
            chinese: 'N',
            flag: 0
		}
	});

	const doUpdateRate = () => {
        state.loading = true;
        state.param.flag = 1;
        getAIData(state.param).then((res) => {
            if(res.state === 'Y')
				ElMessage.success("今日汇率更新成功");
            else
				ElMessage.error("今日汇率更新失败!");
        });
        setTimeout(() => {
            state.loading = false;
        }, 5000);
    };

	const doQueryData = () => {
		if(state.param.money.length <= 0){
			ElMessage.error("查询币种不能为空");
			return;
		}

		state.loading = true;
        state.dataList = [];
        state.param.flag = 0;
        getAIData(state.param).then((res) => {
			const list = res.data ?? [];
            if(list.length > 0){
                // let arr : any = Object.entries(list[0]).map(([key, value]) => ({ [key]: value }));
                // state.dataList = arr.filter((item: any) => {
                //     return item['date'] === undefined && item['CNY'] === undefined;
                // });
                const obj = list[0];
                for(let k in obj){
                	if(k === 'date' || k === 'CNY')
                		continue;

                	let item = {'label':k, 'rate': String(obj[k]), 'desc':'可兑换人民币100元', 'sign':getCurrencySign(k), 'CName':getCurrencyName(k)};
                    state.dataList.push(item);
                }
            }else{
                ElMessage.info("今日暂无汇率信息");
            }

			state.loading = false;
		});

        setTimeout(() => {
            state.loading = false;
        }, 5000);
	};

</script>

<style scoped lang="scss">
.rate-container {
    &-header {
        padding: 0 30px;

        &-money {
            .el-card {
                width: 200px;
                height: 100px;
                padding: 0 10px;
            }
        }
    }

    &-body {
        width: 100%;
        padding: 0 15px;
        :deep(.el-collapse-item__wrap) {
            min-height: 300px;
            border: none;
        }
        :deep(.el-collapse-item__header) {
            &:hover {
                color: var(--el-color-primary);
            }
        }
    }
}
</style>