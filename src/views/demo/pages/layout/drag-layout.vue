<template>
	<div class="widget-layout">
		<div class="layout-between">
			<el-switch
					v-model="state.edited"
					size="large"
					inline-prompt
					style="padding-left: 15px; --el-switch-off-color: #ff4949"
					active-text="编辑状态"
					inactive-text="禁止编辑"
			/>
			<div>
				<el-button v-if="state.edited" size="small" type="primary" icon="el-icon-check" round @click="onSave">保存</el-button>
				<el-button size="small" type="primary" round plain @click="onRestore">还原</el-button>
			</div>
		</div>

		<grid-layout
					 v-model:layout="state.layouts"
					 :col-num="12"
					 :row-height="30"
					 :is-draggable="state.edited"
					 :is-resizable="state.edited"
					 :is-mirrored="false"
					 :vertical-compact="true"
					 :margin="[10, 10]"
					 :use-css-transforms="true"
		>
			<grid-item v-for="item in state.layouts" :x="item.x" :y="item.y" :w="item.w" :h="item.h" :i="item.i" :key="item.i" :static="item.static">
				<div :class="state.edited ? 'grid-box-edited':'grid-box'">
					<component :is="item.component"></component>
				</div>
			</grid-item>
		</grid-layout>
	</div>
</template>

<script setup lang="ts" name="drag-layout">
	import { reactive, markRaw, onMounted } from 'vue';
	import Welcome from './widgets/components/welcome.vue';
	import Weatehr from './widgets/components/weather.vue';
	import Ver from './widgets/components/ver.vue';
	import Time from './widgets/components/time.vue';
	import Process from './widgets/components/progress.vue';
	import { deepClone } from '/@/utils/common';
	import Cookies from 'js-cookie'

	const defLayouts = [
		{ x: 0, y: 0, w: 6, h: 14.8, i: '0', static: false },
		{ x: 6, y: 0, w: 3, h: 5.4, i: '1', static: false },
		{ x: 6, y: 0, w: 3, h: 9.7, i: '2', static: false },
		{ x: 9, y: 0, w: 3, h: 7.0, i: '3', static: false },
		{ x: 9, y: 0, w: 3, h: 8.3, i: '4', static: false },
	]

	const initComponent = () => {
		state.layouts.forEach((item:any) => {
			switch (item.i) {
				case '0':
					item.component = markRaw(Welcome)
					break;
				case '1':
					item.component = markRaw(Weatehr)
					break;
				case '2':
					item.component = markRaw(Ver)
					break;
				case '3':
					item.component = markRaw(Time)
					break;
				case '4':
					item.component = markRaw(Process)
					break;
			}
		})
	}

	const state = reactive({
		layouts: [],
		edited: false,
	});

	const onSave = () => {
		Cookies.set('custom-drag-layout', JSON.stringify(state.layouts))
		state.edited = false;
	}

	const onRestore = () => {
		state.layouts = deepClone(defLayouts)
		initComponent()
		state.edited = false;
		Cookies.remove('custom-drag-layout')
	}

	onMounted(() => {
		let layout = Cookies.get("custom-drag-layout")
		if(layout){
			state.layouts = JSON.parse(layout)
		}else{
			state.layouts = deepClone(defLayouts)
		}

		initComponent()
	})

</script>

<style scoped lang="scss">
	.grid-box {
		background: none;
		overflow: hidden;
		width: 100%;
		height: 100%;
		:deep(.el-card) {
			height: 100% !important;
			width: 100% !important;
		}
	}
	.grid-box-edited {
		@extend .grid-box;
		padding: 10px;
		border: 1px dotted var(--el-color-primary);
		:deep(.el-card__body) {
			background: rgba(0, 0, 0, 0.05);
		}
	}
</style>

