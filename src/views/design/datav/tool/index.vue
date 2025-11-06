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

		<slot name="append"></slot>
	</div>
</template>

<script setup lang="ts" name="work-flow-tool">
	import { ref } from 'vue';
	import { Plus, Check, RefreshRight, Download, FullScreen, DataLine }from '@element-plus/icons-vue';

	const emit = defineEmits(['tool', 'line']);
	const toolList = [
		{kind: 'button', name: 'new', 		tips: "新增", 		icon: Plus },
		{kind: 'button', name: 'save', 		tips: "保存", 		icon: Check },
		{kind: 'divider' },
		{kind: 'button', name: 'download',	tips: "下载", 		icon: Download },
		{kind: 'divider' },
		{kind: 'button', name: 'preview',	tips: "预览", 		icon: DataLine },
		{kind: 'button', name: 'fullscreen',tips: "全屏", 		icon: FullScreen },
	]

	const toolbarBtnClick = (item: any) => {
		emit('tool', item.name);
	};

</script>
