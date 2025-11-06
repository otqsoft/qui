<template>
	<div class="card-back">
		<h1>大屏卡片模板</h1>
	</div>
</template>

<script>
	export default {
		kind: 'component',
		title: "模板",
		icon: "ele-House",
		description: "测试模板,提供参考",
		data() {
			return {
				
			}
		},
		methods: {
			onResize(){
			}
		}
	}
</script>

<style scoped lang="scss">
	.card-back {
		width: 100%;
		height: 100%;
		color: white;
		background-color: rgba(0, 0, 0, 0.06);
		border: 1px solid #012478;
		border-radius: 5px;
		h1 {
			width: 100%;
			padding: 5px;
			font-size: 16px;
			text-align: center;
		}
	}
</style>
