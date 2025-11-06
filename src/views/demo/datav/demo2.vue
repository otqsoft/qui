<template>
	<div class="visualizing-datav">
		<!-- 顶部 -->
		<Header title="模拟测试大屏二"></Header>

		<div class="big-data-down">
			<!-- 左边 -->
			<div class="big-data-down-left">
				<Weather></Weather>
				<div class="flex-warp-item">
					<div class="flex-warp-item-box">
						<div class="flex-title">当前设备状态</div>
						<div class="flex-content flex-content-overflow">
							<div class="d-states">
								<div class="d-states-item">
									<SvgIcon name="ele-Odometer" class="i-bg1" />
									<div class="d-states-flex">
										<div class="d-states-item-label">园区设备数</div>
										<div class="d-states-item-value">99</div>
									</div>
								</div>
								<div class="d-states-item">
									<SvgIcon name="ele-FirstAidKit" class="i-bg2" />
									<div class="d-states-flex">
										<div class="d-states-item-label">预警设备数</div>
										<div class="d-states-item-value">10</div>
									</div>
								</div>
								<div class="d-states-item">
									<SvgIcon name="ele-VideoPlay" class="i-bg3" />
									<div class="d-states-flex">
										<div class="d-states-item-label">运行设备数</div>
										<div class="d-states-item-value">20</div>
									</div>
								</div>
							</div>
							<div class="d-btn">
								<div class="d-btn-item" v-for="(v, k) in dBtnList" :key="k" :class="{ 'd-btn-active': dBtnActive === k }">
									<SvgIcon name="ele-Money" class="d-btn-item-left" />
									<div class="d-btn-item-center">
										<div>{{ v.v1 }}</div>
										<div>{{ v.v2 }}|{{ v.v3 }}</div>
									</div>
									<div class="d-btn-item-eight">{{ v.v4 }}</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="flex-warp-item">
					<div class="flex-warp-item-box">
						<div class="flex-title">近30天预警总数</div>
						<div class="flex-content" ref="rightChartData1"></div>
					</div>
				</div>
			</div>

			<!-- 右边 -->
			<div class="big-data-map">
				<div class="big-data-down-center-one">
					<!-- 地图 -->
					<Map></Map>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
import { toRefs, reactive, onMounted, getCurrentInstance, defineComponent } from 'vue';
import * as echarts from 'echarts';
import 'echarts-gl';
import { NextLoading } from '/@/utils/loading';
import Map from './components/map.vue';
import Weather from './components/weather.vue';
import Header from './components/header.vue';
import { dBtnList, chartData4List } from './mock/data';
import { optionArea } from './mock/options';

export default defineComponent({
	name: 'visualizingLinkDemo2',
	components: {
		Map,
		Weather,
		Header,
	},
	setup() {
		const { proxy } = getCurrentInstance() as any;
		const state = reactive({
			dBtnList,
			chartData4Index: 0,
			dBtnActive: 0,
			chartData4List,
			myCharts: [] as Array<any>,
		});

		// 近30天预警总数
		const initRightChartData1 = () => {
			const myChart = echarts.init(proxy.$refs.rightChartData1);
			myChart.setOption(optionArea);
			state.myCharts.push(myChart);
		};

		// 页面加载时
		onMounted(async () => {
			NextLoading.done();
			await initRightChartData1();
		});

		return {
			...toRefs(state),
			state,
		};
	},
});
</script>

<style scoped lang="scss">
@import './theme/index.scss';
.big-data-map {
	width: 70%;
	display: flex;
	flex-direction: column;
	.big-data-down-center-one {
		height: 100%;
		padding: 0 7.5px 15px;
	}
}
</style>
