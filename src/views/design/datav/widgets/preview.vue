<template>
	<div class="work-back" :style="{'background-image': params.backImage, width: params.backWidth+'px', height: params.backHeight+'px'}">
		<grid-layout class="work-grid"
					 v-model:layout="params.layouts"
					 :col-num="12"
					 :row-height="10"
					 :is-draggable="false"
					 :is-resizable="false"
					 :is-mirrored="false"
					 :vertical-compact="true"
					 :margin="[10, 10]"
					 :use-css-transforms="true"
		>
			<grid-item v-for="item in params.layouts" :x="item.x" :y="item.y" :w="item.w" :h="item.h" :i="item.i" :key="item.i" static="true">
				<component :is="allComps[item.component]"></component>
			</grid-item>
		</grid-layout>
	</div>
</template>

<script setup lang="ts" name="datav-design-work">
	import { onMounted, ref } from 'vue';
	import allComps from './components/index';
	import { useRoute } from 'vue-router';
	import { NextLoading } from '/@/utils/loading';

	const route = useRoute();
	const params = ref({
		backWidth: 1920,
		backHeight: 1080,
		backImage: '',
		layouts : []
	})

	onMounted(() => {
		NextLoading.done();
		let val : any = route.query.params

		if(val){
			try {
				val = decodeURIComponent(val)
				params.value = JSON.parse(val)
			}catch (e) {
				console.log('datav-error 参数加载失败', e)
			}
		}
	})

</script>

<style scoped lang="scss">
	.work-back {
		background-repeat: no-repeat;
		background-size: cover;
		background-position: center;
	}
	.work-grid {
		width: 100%;
		height: 100%;
	}
</style>
