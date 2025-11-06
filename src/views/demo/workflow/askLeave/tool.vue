<template>
	<div class="toolbar">
		<ul>
			<div v-for="item in toolList">
				<el-tooltip v-if="item.kind == 'button'" effect="light" placement="bottom" :content="item.tips">
					<li @click="toolbarBtnClick(item)" >
						<component :is="item.icon" />
					</li>
				</el-tooltip>
				<el-divider v-else direction="vertical" style="margin-top: 10px"/>
			</div>
		</ul>
	</div>
</template>

<script setup lang="ts" name="ask-leave-tool">
	import { Plus, Check, ZoomOut, ZoomIn, RefreshLeft, Switch, Picture, FullScreen } from '@element-plus/icons-vue';

	const emit = defineEmits(['tool']);
	const toolList = [
		{kind: 'button', name: 'new', 		tips: "新增", 		icon: Plus },
		{kind: 'button', name: 'save', 		tips: "保存图片", 	icon: Picture },
		{kind: 'divider' },
		{kind: 'button', name: 'switch',	tips: "切换设计/数据",icon: Switch },
		{kind: 'divider' },
		{kind: 'button', name: 'zoomin', 	tips: "放大", 		icon: ZoomIn },
		{kind: 'button', name: 'zoomout',	tips: "缩小", 		icon: ZoomOut },
		{kind: 'button', name: 'restore',	tips: "还原", 		icon: RefreshLeft },
		{kind: 'divider' },
		{kind: 'button', name: 'fullscreen',tips: "全屏", 		icon: FullScreen },
	]

	const toolbarBtnClick = (item: any) => {
		emit('tool', item.name);
	};

</script>

