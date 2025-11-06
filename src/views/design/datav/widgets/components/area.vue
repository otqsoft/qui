<template>
	<div class="card-back">
		<h1>区域图</h1>
		<div class="card_echart">
			<q-echarts :option="areaOption">
			</q-echarts>
		</div>
	</div>
</template>

<script>
	import { areaOption } from './mock'

	export default {
		kind: 'echart',
		title: "区域图",
		icon: "ele-HelpFilled",
		description: "测试模板,区域图",
		data() {
			return {
				areaOption,
			}
		},
		mounted(){
		},
		methods: {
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
		padding: 10px;
		overflow: hidden;
		height: calc(100% - 25px)
	}
</style>
