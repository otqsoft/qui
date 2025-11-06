<template>
	<div class="big-data-down-center-one-content" ref="rightChartData5">
		<div ref="the3DEarth"></div>
		<div :class="v.topLevelClass" v-for="(v, k) in earth3DBtnList" :key="k">
			<div class="circle" v-for="i in 4" :key="i"></div>
			<div class="text-box">
				<SvgIcon :name="v.icon" style="font-size: 28px" />
				<div class="text">{{ v.label }}</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts">
import { toRefs, reactive, onMounted, getCurrentInstance, defineComponent } from 'vue';
import * as echarts from 'echarts';
import { earth3DBtnList } from '../mock/data';
import worldImg from '../theme/images/world.jpg';
import bathymetryImg from '../theme/images/bathymetry.jpg';

export default defineComponent({
	props: {
		state: {
			type: Object,
		},
	},
	setup(props) {
		const { proxy } = getCurrentInstance() as any;
		const dataList = reactive({
			earth3DBtnList,
			myCharts: [],
			the3DEarth: null as HTMLDivElement | null,
		});

		const init3DEarth = (globeRadius:any) => {
			let el = dataList.the3DEarth!;
			el.style.height = `${proxy.$refs.rightChartData5.offsetHeight}px`;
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
			dataList.myCharts.push(myChart);
		};
		// 监听地球大小变化
		const initAddEventListener3DEarth = () => {
			let w = document.body.clientWidth;
			let globeRadius = 0;
			if (w >= 1920) globeRadius = 100;
			else if (w > 1200 && w < 1920) globeRadius = 70;
			else if (w > 992 && w < 1200) globeRadius = 60;
			else if (w > 768 && w < 992) globeRadius = 40;
			else if (w < 768) globeRadius = 20;
			init3DEarth(globeRadius);
		};
		// 批量设置 echarts resize
		const initEchartsResize = () => {
			initAddEventListener3DEarth();
			window.addEventListener('resize', () => {
				for (let i = 0; i < dataList.myCharts.length; i++) {
					dataList.myCharts[i].resize();
				}
				initAddEventListener3DEarth();
			});
		};

		// 页面加载时
		onMounted(async () => {
			await initEchartsResize();
		});

		return {
			...toRefs(dataList),
			earth3DBtnList,
		};
	},
});
</script>

<style scoped lang="scss">
.big-data-down-center-one-content {
	height: 100%;
	position: relative;
	.fixed-top,
	.fixed-right,
	.fixed-bottom,
	.fixed-left {
		position: absolute;
		width: 100px;
		height: 100px;
		display: flex;
		cursor: pointer;
		.circle {
			position: absolute;
			border-radius: 50%;
			background: rgba(0, 0, 0, 0.01);
			z-index: 10;
		}
		.text-box {
			position: relative;
			z-index: 11;
			color: #c0d1f2;
			margin: auto;
			text-align: center;
			font-size: 12px;
			i {
				font-size: 28px;
				margin-bottom: 10px;
			}
		}
	}
	.fixed-top {
		left: 20px;
		top: 20px;
	}
	.fixed-right {
		right: 20px;
		top: 20px;
	}
	.fixed-bottom {
		right: 20px;
		bottom: 20px;
	}
	.fixed-left {
		left: 20px;
		bottom: 20px;
	}
	.circle:nth-of-type(1) {
		width: 100px;
		height: 95px;
		animation: turnAround 6s infinite linear;
		box-shadow: 0 0 1px 0 #869fe4, inset 0 0 10px 0 #869fe4;
	}
	.circle:nth-of-type(2) {
		width: 95px;
		height: 100px;
		animation: turnAround 10s infinite linear;
		box-shadow: 0 0 1px 0 #3397f2, inset 0 0 10px 0 #3397f2;
	}
	.circle:nth-of-type(3) {
		width: 110px;
		height: 100px;
		animation: turnAround 5s infinite linear;
		box-shadow: 0 0 1px 0 #3eaadc, inset 0 0 10px 0 #3eaadc;
	}
	.circle:nth-of-type(4) {
		width: 100px;
		height: 110px;
		animation: turnAround 15s infinite linear;
		box-shadow: 0 0 1px 0 #09f, inset 0 0 10px 0 #09f;
	}
	@keyframes turnAround {
		100% {
			transform: rotate(360deg);
		}
	}
}
</style>
