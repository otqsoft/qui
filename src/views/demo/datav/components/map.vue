<template>
	<div class="big-data-down-center-one-content" ref="rightChartData5">
		<div class="map" ref="map"></div>
	</div>
</template>

<script lang="ts">
import { nextTick, onMounted, getCurrentInstance, defineComponent } from 'vue';
import * as echarts from 'echarts';
import chinaJson from '../mock/china.json';
import { mapData, convertData, viewMap, mapGeo, formatterTip, mapName, geoCoordMap } from '../mock/map';

export default defineComponent({
	setup() {
		const { proxy } = getCurrentInstance() as any;

		onMounted(async () => {
			echarts.registerMap('china', chinaJson);
			const myChart = echarts.init(proxy.$refs.map);
			// let el = proxy.$refs.map;
			// el.style.height = `${proxy.$refs.rightChartData5.offsetHeight}px`;
			// const myChart = echarts.init(el);

			nextTick(() => {
				var mapFeatures = echarts.getMap(mapName).geoJson.features;
				mapFeatures.forEach(function (v: any) {
					// 地区名称
					var name = v.properties.name;
					// 地区经纬度
					geoCoordMap[name] = v.properties.cp;
				});

				var max = 480,
					min = 9;
				var maxSize4Pin = 100,
					minSize4Pin = 20;

				var options = {
					tooltip: {
						trigger: 'item',
						backgroundColor: 'rgba(1,0,78,0.8)',
						borderWidth: '1',
						textStyle: {
							color: 'white',
						},
						formatter: formatterTip,
					},

					visualMap: viewMap,

					geo: mapGeo,

					series: [
						//1）全省的散点
						{
							name: '散点',
							type: 'scatter',
							coordinateSystem: 'geo',
							data: convertData(mapData),
							symbolSize: function (val: any) {
								return val[2] / 10;
							},
							label: {
								normal: {
									formatter: '{b}',
									position: 'right',
									show: false,
								},
								emphasis: {
									show: false,
								},
							},
							itemStyle: {
								normal: {
									color: '#05C3F9',
								},
							},
						},
						// 2）为了与visualMap配对，必须要加上
						{
							type: 'map',
							map: mapName,
							geoIndex: 0,
							aspectScale: 0.75, // 长宽比
							showLegendSymbol: false, // 存在legend时显示
							label: {
								normal: {
									show: true,
								},
								emphasis: {
									show: false,
									textStyle: {
										color: '#fff',
									},
								},
							},
							roam: true,
							itemStyle: {
								normal: {
									areaColor: '#031525',
									borderColor: '#3B5077',
								},
								emphasis: {
									areaColor: '#2B91B7',
								},
							},
							animation: false,
							data: mapData,
						},
						// 3）气泡
						{
							name: '点',
							type: 'scatter',
							coordinateSystem: 'geo',
							symbol: 'pin',
							symbolSize: function (val: any) {
								var a = (maxSize4Pin - minSize4Pin) / (max - min);
								var b = minSize4Pin - a * min;
								b = maxSize4Pin - a * max;
								return a * val[2] + b;
							},
							label: {
								normal: {
									show: true,
									textStyle: {
										color: '#fff',
										fontSize: 9,
									},
								},
							},
							itemStyle: {
								normal: {
									color: '#F62157',
								},
							},
							zlevel: 6,
							data: convertData(mapData),
						},
						//4.前五个有效果的光圈
						{
							name: 'top5',
							type: 'effectScatter',
							coordinateSystem: 'geo',
							data: convertData(
								mapData
									.sort(function (a, b) {
										return b.value - a.value;
									})
									.slice(0, 5)
							),
							symbolSize: function (val: any) {
								return val[2] / 10;
							},
							showEffectOn: 'render',
							rippleEffect: {
								brushType: 'stroke',
							},
							hoverAnimation: true,
							label: {
								normal: {
									formatter: '{b}',
									position: 'right',
									show: true,
								},
							},
							itemStyle: {
								normal: {
									color: 'yellow',
									shadowBlur: 10,
									shadowColor: 'yellow',
								},
							},
							zlevel: 1,
						},
					],
				};

				myChart.setOption(options);

				window.addEventListener('resize', function () {
					myChart.resize();
				});
			});
		});
	},
});
</script>

<style scoped lang="scss">
.big-data-down-center-one-content {
	height: 100%;
	position: relative;
	.map {
		width: 100%;
		height: 100%;
	}
}
</style>
