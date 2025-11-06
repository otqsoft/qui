<template>
	<div class="visualizing-datav">
		<!-- 顶部 -->
		<Header title="模拟测试大屏一"></Header>

		<div class="big-data-down">
			<!-- 左边 -->
			<div class="big-data-down-left">
				<!-- 天气信息 -->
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

			<!-- 中间 -->
			<div class="big-data-down-center">
				<div class="big-data-down-center-one">
					<!-- 3D地图 -->
					<Map3D :state="state"></Map3D>
				</div>
				<div class="big-data-down-center-two">
					<div class="flex-warp-item-box">
						<div class="flex-title">
							<span>当前设备监测</span>
							<span class="flex-title-small">单位：次</span>
						</div>
						<div class="flex-content">
							<div class="flex-content-left">
								<div class="monitor-item" v-for="(v, k) in chartData4List" :key="k">
									<div class="monitor-wave" :class="{ 'monitor-active': k === chartData4Index }">
										<div class="monitor-z-index">
											<div class="monitor-item-label">{{ v.label }}</div>
										</div>
									</div>
								</div>
							</div>
							<div class="flex-content-right" ref="rightChartData4"></div>
						</div>
					</div>
				</div>
			</div>

			<!-- 右边 -->
			<div class="big-data-down-right">
				<div class="flex-warp-item">
					<div class="flex-warp-item-box">
						<div class="flex-title">
							<span>近7天产品追溯扫码统计</span>
							<span class="flex-title-small">单位：次</span>
						</div>
						<div class="flex-content" ref="rightChartData3"></div>
					</div>
				</div>
				<div class="flex-warp-item">
					<div class="flex-warp-item-box">
						<div class="flex-title">当前任务统计</div>
						<div class="flex-content">
							<div class="task">
								<div class="task-item task-first-item">
									<div class="task-item-value task-first">25</div>
									<div class="task-item-label">待办任务</div>
								</div>
								<div class="task-item">
									<div class="task-item-box task1">
										<div class="task-item-value">12</div>
										<div class="task-item-label">施肥</div>
									</div>
								</div>
								<div class="task-item">
									<div class="task-item-box task2">
										<div class="task-item-value">3</div>
										<div class="task-item-label">施药</div>
									</div>
								</div>
								<div class="task-item">
									<div class="task-item-box task3">
										<div class="task-item-value">5</div>
										<div class="task-item-label">农事</div>
									</div>
								</div>
								<div class="task-item">
									<div class="task-item-box task4">
										<div class="task-item-value">3</div>
										<div class="task-item-label">巡园</div>
									</div>
								</div>
								<div class="task-item">
									<div class="task-item-box task5">
										<div class="task-item-value">2</div>
										<div class="task-item-label">采集</div>
									</div>
								</div>
							</div>
							<div ref="rightChartData6" class="progress"></div>
						</div>
					</div>
				</div>
				<div class="flex-warp-item">
					<div class="flex-warp-item-box">
						<div class="flex-title">
							<span>近7天投入品记录</span>
							<span class="flex-title-small">单位：件</span>
						</div>
						<div class="flex-content" ref="rightChartData2"></div>
					</div>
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
import Map3D from './components/map3D.vue';
import Weather from './components/weather.vue';
import Header from './components/header.vue';
import { dBtnList, chartData4List } from './mock/data';
import { optionArea, optionDevice, optionScan, optionTask, optionInput } from './mock/options';

export default defineComponent({
	name: 'visualizingLinkDemo1',
	components: {
		Map3D,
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
		// 当前设备监测
		const initRightChartData4 = () => {
			const myChart = echarts.init(proxy.$refs.rightChartData4);
			myChart.setOption(optionDevice);
			state.myCharts.push(myChart);
		};
		// 近7天产品追溯扫码统计
		const initRightChartData3 = () => {
			const myChart = echarts.init(proxy.$refs.rightChartData3);
			myChart.setOption(optionScan);
			state.myCharts.push(myChart);
		};
		// 当前任务统计
		const initRightChartData6 = () => {
			const myChart = echarts.init(proxy.$refs.rightChartData6);
			myChart.setOption(optionTask);
			state.myCharts.push(myChart);
		};
		// 近7天投入品记录
		const initRightChartData2 = () => {
			const myChart = echarts.init(proxy.$refs.rightChartData2);
			myChart.setOption(optionInput);
			state.myCharts.push(myChart);
		};

		// 页面加载时
		onMounted(async () => {
			NextLoading.done();
			await initRightChartData1();
			await initRightChartData4();
			await initRightChartData3();
			await initRightChartData2();
			await initRightChartData6();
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
</style>
