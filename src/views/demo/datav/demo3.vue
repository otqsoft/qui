<template>
	<div class="visualizing-datav datav-demo3">
		<!-- 顶部 -->
		<Header title="模拟测试大屏三" :buttonvisible="false" />

		<div class="big-data-down" >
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
										<div class="d-states-item-label">设备总数</div>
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
								<div class="d-states-item">
									<SvgIcon name="ele-VideoPlay" class="i-bg4" />
									<div class="d-states-flex">
										<div class="d-states-item-label">离线设备数</div>
										<div class="d-states-item-value">8</div>
									</div>
								</div>
							</div>
							<div class="d-btn">
								<div class="d-btn-item" v-for="(v, k) in state.dBtnListEx" :key="k" :class="{ 'd-btn-active': state.dBtnActive === k }">
									<div class="d-btn-item-center">
										<div>{{ v.v1 }}</div>
									</div>
									<div class="d-btn-item-eight">{{ v.v4 }}</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="flex-warp-item">
					<div class="flex-warp-item-box">
						<div class="flex-title">因子信息</div>
						<div class="flex-content" ref="rightChartData1"></div>
					</div>
				</div>
			</div>

			<!-- 右边 -->
			<div class="big-data-map">
				<div class="big-data-down-center-one">
					<!-- 地图 -->
					<div ref="echartsMapRef" class="layout-map"></div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts" name="visualizingLinkDemo3">
	import { toRefs, reactive, onMounted, getCurrentInstance, defineComponent } from 'vue';
	import { NextLoading } from '/@/utils/loading';
	import Header from './components/header.vue';
	import Weather from './components/weather.vue';
	import { dBtnListEx, chartData4List } from './mock/data';
	import * as echarts from 'echarts';
	import { optionArea } from '/@/views/demo/datav/mock/options';
	import 'echarts/extension/bmap/bmap';
	import  bmp_style from './mock/mapp_config.json';

	const { proxy } = getCurrentInstance() as any;
	const state = reactive({
		dBtnListEx,
		chartData4Index: 0,
		dBtnActive: 0,
		chartData4List,
		myCharts: [] as Array<any>,
	});

	// 因子信息
	const initRightChartData1 = () => {
		// const myChart = echarts.init(proxy.$refs.rightChartData1);
		// myChart.setOption(optionArea);
		// state.myCharts.push(myChart);
	};

	// 初始化 echartsMap
	const initEchartsMap = () => {
		// 设置div容器高宽
		resizeMainContainer();

		const myChart = echarts.init(proxy.$refs.echartsMapRef);
		const option = {
			tooltip: {
				trigger: 'item',
			},
			color: ['#9a60b4', '#ea7ccc'],
			bmap: {
				center: [104.114129, 37.550339],
				zoom: 5,
				roam: true,
				mapStyle: {
					styleJson: bmp_style,
				},
			},
			series: [],
		};

		myChart.setOption(option);

		window.addEventListener('resize', () => {
			// 屏幕大小自适应，重置容器高宽
			resizeMainContainer();
			myChart.resize();
		});
	};

	const resizeMainContainer = () => {
		proxy.$refs.echartsMapRef.style.width = window.innerWidth+'px';
		proxy.$refs.echartsMapRef.style.height = window.innerHeight-120+'px';
	};

	// 页面加载时
	onMounted(async () => {
		NextLoading.done();
		initEchartsMap();
		await initRightChartData1();
	});
</script>

<style scoped lang="scss">
	@import './theme/index.scss';
	.datav-demo3 {
		background: url('./theme/images/bg2.png');
	}
	.big-data-map {
		width: 70%;
		display: flex;
		flex-direction: column;
		.big-data-down-center-one {
			height: 100%;
			padding: 0 7.5px 15px;
		}
	}

	// 去logo
	::v-deep {
		.BMap_cpyCtrl {
			display: none;
		}
		.anchorBL {
			display: none;
		}
	}
</style>