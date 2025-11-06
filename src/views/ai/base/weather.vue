<template>
    <q-container :cardMode="getCardMode()" class="weather-container" v-loading="state.loading">
        <div class="weather-title-back">
            <div class="weather-title-box">
                <el-cascader
                        class="weather-title-box-text"
                        :options="state.options"
                        :props="{checkStrictly: true}"
                        v-model="state.selected"
                        clearable
                        placeholder="请选择城市"
                >
                    <template #default="{ node, data }">
                        <span>{{ data.label }}</span>
                        <span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
                    </template>
                </el-cascader>
                <el-button icon="ele-Search" @click="doQueryData">搜索</el-button>
            </div>
        </div>

        <div class="weather-context">
            <el-row justify="center" :gutter="10">
                <el-col :xs="5" :sm="5" :md="5" :lg="6" :xl="4">
                    <el-card shadow="hover" header="今天">

                        <q-weather ref="weaterRef1" class="weather-context-big-weather"></q-weather>
                        <q-weather ref="weaterRef11" size="small" style="height: 30px"></q-weather>
                    </el-card>
                </el-col>
                <el-col :xs="5" :sm="5" :md="5" :lg="6" :xl="4">
                    <el-card shadow="hover" header="明天">
                        <q-weather ref="weaterRef2" class="weather-context-big-weather"></q-weather>
                        <q-weather ref="weaterRef21" size="small" style="height: 30px"></q-weather>
                    </el-card>
                </el-col>
                <el-col :xs="5" :sm="5" :md="5" :lg="6" :xl="4">
                    <el-card shadow="hover" :header="state.week1">
                        <q-weather ref="weaterRef3" class="weather-context-big-weather"></q-weather>
                        <q-weather ref="weaterRef31" size="small" style="height: 30px"></q-weather>
                    </el-card>
                </el-col>
                <el-col :xs="5" :sm="5" :md="5" :lg="6" :xl="4">
                    <el-card shadow="hover" :header="state.week2">
                        <q-weather ref="weaterRef4" class="weather-context-big-weather"></q-weather>
                        <q-weather ref="weaterRef41" size="small" style="height: 30px"></q-weather>
                    </el-card>
                </el-col>
            </el-row>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="ai_weather">
	import { reactive, onMounted, nextTick, getCurrentInstance } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage } from 'element-plus';
	import { getAIData } from '/@/api/ai';
    import { regionData, codeToText } from 'element-china-area-data';

    const weeks = ['周一','周二','周三','周四','周五','周六','周日']
    const { proxy } = <any>getCurrentInstance();
	const state = reactive({
		loading: false,
        options: regionData,
        selected: ["41","4101"],
        week1: '无',
        week2: '无',
		param: {
			kind: 4003,
            city: '',
            days: 3
		}
	});

	const doQueryData = () => {
		if(!state.selected || state.selected.length === 0){
            ElMessage.error("请选择城市");
            return;
        }

		let code : any = state.selected.at(state.selected.length-1);
        state.param.city = codeToText[code];
        if(state.param.city === ''){
            ElMessage.error("查询城市不能为空");
            return;
        }
		state.loading = true;
        getAIData(state.param).then((res) => {
            let list:any = res.data[0]?.casts ?? [];

            if(list[0]) {
            	proxy.$refs.weaterRef1.updateValue({city:state.param.city, weather: list[0].dayweather, temperature: list[0].daytemp, winddirection: list[0].daywind+list[0].daypower, airquality: '优'});
				proxy.$refs.weaterRef11.updateValue({city:state.param.city, weather: list[0].nightweather, temperature: list[0].nighttemp, winddirection: list[0].nightwind+list[0].nightpower, airquality: '良'});
            }
            if(list[1]) {
            	proxy.$refs.weaterRef2.updateValue({city:state.param.city, weather: list[1].dayweather, temperature: list[1].daytemp, winddirection: list[1].daywind+list[1].daypower, airquality: '优'});
                proxy.$refs.weaterRef21.updateValue({city:state.param.city, weather: list[1].nightweather, temperature: list[1].nighttemp, winddirection: list[1].nightwind+list[1].nightpower, airquality: '良'});
            }
            if(list[2]) {
            	proxy.$refs.weaterRef3.updateValue({city:state.param.city, weather: list[2].dayweather, temperature: list[2].daytemp, winddirection: list[2].daywind+list[2].daypower, airquality: '优'});
                proxy.$refs.weaterRef31.updateValue({city:state.param.city, weather: list[2].nightweather, temperature: list[2].nighttemp, winddirection: list[2].nightwind+list[2].nightpower, airquality: '良'});
                state.week1 = weeks[list[2].week-1];
            }
            if(list[3]) {
            	proxy.$refs.weaterRef4.updateValue({city:state.param.city, weather: list[3].dayweather, temperature: list[3].daytemp, winddirection: list[3].daywind+list[3].daypower, airquality: '优'});
                proxy.$refs.weaterRef41.updateValue({city:state.param.city, weather: list[3].nightweather, temperature: list[3].nighttemp, winddirection: list[3].nightwind+list[3].nightpower, airquality: '良'});
                state.week2 = weeks[list[3].week-1];
            }

			state.loading = false;
		});

        setTimeout(() => {
            state.loading = false;
        }, 5000);
	};

    onMounted(() => {
        nextTick(() => {
            doQueryData();
        });
    })

</script>

<style scoped lang="scss">
.weather-container {
    .weather-title-back {
        height: 60px;
        width: 100%;
        padding: 10px 120px;

        .weather-title-box {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background-color: var(--el-border-color-light);
            border-radius: 25px;
            height: 100%;
            &:hover {
                background-color: var(--el-border-color-lighter);
            }

            :deep(.el-input__wrapper) {
                background-color: transparent;
                border-bottom-left-radius: 25px;
                border-top-left-radius: 25px;
                border: 0 !important;
                box-shadow: 0 0 0 0px;
                padding: 5px 25px;
            }
            :deep(.el-cascader) {
                width: 100%;
            }
            :deep(.el-button) {
                background: var(--el-color-primary-light-3);
                border-radius: 25px;
                border: 0 !important;
                box-shadow: 0 0 0 0px;
                color: white;
                font-size: 18px;
                width: 100px;
                height: 100%;
                &:hover {
                    background: var(--el-color-primary);
                }
            }
            :deep(.el-button i.el-icon,.el-button i.iconfont,.el-button i.fa,.el-button--default i.iconfont,.el-button--default i.fa){
                font-size: 18px !important;
                margin-top: 0!important;
            }
        }
    }

    .weather-context {
        width: 100%;
        height: 500px;
        padding: 60px 20px;
        .el-card {
            height: 320px;
            padding: 0 5px;
            display: flex;
            justify-content: space-between;
            flex-direction: column;
        }
        :deep(.el-card__header) {
            font-size: 18px;
            font-weight: bold;
        }
        &-big-weather {
            height: 200px;
            padding-bottom: 110px;
        }
    }
}
</style>