<template>
	<div class="card-back">
		<h1>饼图</h1>
		<div class="card_echart">
			<q-echarts :option="pieOption">
			</q-echarts>
		</div>
	</div>
</template>

<script>
	import { pieOption } from './mock'

	export default {
		kind: 'echart',
		title: "饼图",
		icon: "ele-HelpFilled",
		description: "测试模板,饼图",
		data() {
			return {
				pieOption,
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
