<template>
	<div class="layout-padding">
		<div id="container" class="layout-map"></div>
	</div>
</template>

<script setup lang="ts" name="echartsMap">
	import { reactive, onMounted, nextTick, getCurrentInstance } from 'vue';
	import 'echarts/extension/bmap/bmap';
	import { loadJS } from './load';

	const { proxy } = getCurrentInstance() as any;

	// 定义变量内容
	const state = reactive({
	});

	// 初始化
	const init = async() => {
		let ak = "DBLvoNo6qwS2SX4G7fulrAviFDf7NTI1";
		var BMapGL : any = await loadJS(`//api.map.baidu.com/api?type=webgl&v=1.0&ak=${ak}&callback=BMapGLinit`, "BMapGL", "BMapGLinit");

		var map = new BMapGL.Map('container');
		map.centerAndZoom(new BMapGL.Point(116.297611, 40.047363), 20);
		map.enableScrollWheelZoom();
		map.setTilt(55);
		map.setDisplayOptions({
			poiText: false,
			poiIcon: false
		})
	};

	// 页面加载时
	onMounted(() => {
		nextTick(() => {
			init();
		});
	});
</script>

<style scoped lang="scss">
.layout-map {
	height: 100%;
	width: 100%;
}
::v-deep {
	.BMap_cpyCtrl {
		display: none;
	}
	.anchorBL {
		display: none;
	}
}
</style>