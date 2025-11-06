<template>
	<div class="card-back">
		<div class="card_echart" >
			<div ref="echartRef" class="echart"></div>
		</div>
	</div>
</template>

<script>
	import * as echarts from 'echarts';
	import 'echarts-gl';
	import worldImg from '../../../../demo/datav/theme/images/world.jpg';
	import bathymetryImg from '../../../../demo/datav/theme/images/bathymetry.jpg';

	export default {
		kind: 'echart',
		title: "3D地球",
		icon: "ele-ChromeFilled",
		description: "测试模板,3D地球",
		...echarts,
		data() {
			return {
			}
		},
		mounted(){
			this.$nextTick(() => {
				this.initAddEventListener3DEarth()
				window.addEventListener('resize', () => {
					this.initAddEventListener3DEarth()
				});
			})
		},
		methods: {
			resize(){
				setTimeout(() => {
					this.initAddEventListener3DEarth()
				}, 0)
			},
			initAddEventListener3DEarth(){
				let w = document.body.clientWidth;
				let globeRadius = 0;
				if (w >= 1920) globeRadius = 100;
				else if (w > 1200 && w < 1920) globeRadius = 70;
				else if (w > 992 && w < 1200) globeRadius = 60;
				else if (w > 768 && w < 992) globeRadius = 40;
				else if (w < 768) globeRadius = 20;
				this.init3DEarth(globeRadius);
			},
			init3DEarth(globeRadius){
				let el = this.$refs.echartRef
				const myChart = echarts.init(el);
				const option = {
					globe: {
						baseTexture: worldImg,
						heightTexture: bathymetryImg,
						shading: 'realistic',
						light: {
							ambient: {
								intensity: 0.4,
							},
							main: {
								intensity: 0.4,
							},
						},
						viewControl: {
							autoRotate: true,
						},
						postEffect: {
							enable: true,
							bloom: {
								enable: true,
							},
						},
						globeRadius,
					},
					series: {
						type: 'lines3D',
						coordinateSystem: 'globe',
						blendMode: 'lighter',
						lineStyle: {
							width: 1,
							color: 'rgb(50, 50, 150)',
							opacity: 0.1,
						},
						data: [],
					},
				};
				// 随机模拟攻击线
				let rodamData = function () {
					let longitude = 105.18;
					let longitude2 = Math.random() * 360 - 180;
					let latitude = 37.51;
					let latitude2 = Math.random() * 180 - 90;
					return {
						coords: [
							[longitude2, latitude2],
							[longitude, latitude],
						],
						value: (Math.random() * 3000).toFixed(2),
					};
				};
				for (let i = 0; i < 150; i++) {
					option.series.data = option.series.data.concat(rodamData());
				}
				myChart.setOption(option);
			}
		}
	}
</script>

<style scoped lang="scss">
	.card-back {
		width: 100%;
		height: 100%;
		color: white;
		background-color: rgba(0, 0, 0, 0.2);
		border: 1px solid #012478;
		border-radius: 5px;
		overflow: hidden;
		h1 {
			width: 100%;
			padding: 5px;
			font-size: 16px;
			text-align: center;
		}
	}
	.card_echart {
		height: 100%;
		width: 100%;
	}
	.echart {
		@extend .card_echart;
	}
</style>
