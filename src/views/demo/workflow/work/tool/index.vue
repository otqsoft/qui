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
		<div v-if="props.designMode">
			<span>线型</span>
			<el-select v-model="lineKind" size="small" style="padding-left: 5px; width: 100px" @change="lineChange">
				<el-option label="贝塞尔曲线" value='Bezier' />
				<el-option label="折线" value='Flowchart' />
				<el-option label="直线" value='Straight' />
				<el-option label="状态机" value='StateMachine' />
			</el-select>
		</div>
	</div>
</template>

<script setup lang="ts" name="work-flow-tool">
	import { ref } from 'vue';
	import { jsplumbDefaults } from '../js/config';
	import { Plus, Check, ZoomOut, ZoomIn, RefreshLeft, Switch, Delete, Picture, Help, FullScreen, DocumentCopy } from '@element-plus/icons-vue';

	const lineKind = ref(jsplumbDefaults.Connector[0]);
	const props = defineProps({
		designMode: {
			type: Boolean,
			default: true,
		}
	});
	const emit = defineEmits(['tool', 'line']);
	const toolList = [
		{kind: 'button', name: 'new', 		tips: "新增", 		icon: Plus },
		{kind: 'button', name: 'delete',	tips: "删除", 		icon: Delete },
		{kind: 'button', name: 'savepic',	tips: "保存图片", 	icon: Picture },
		{kind: 'divider' },
		{kind: 'button', name: 'switch',	tips: "切换设计/数据",icon: Switch },
		{kind: 'button', name: 'copy',		tips: "复制",		icon: DocumentCopy },
		{kind: 'divider' },
		{kind: 'button', name: 'zoomin', 	tips: "放大", 		icon: ZoomIn },
		{kind: 'button', name: 'zoomout',	tips: "缩小", 		icon: ZoomOut },
		{kind: 'button', name: 'restore',	tips: "还原", 		icon: RefreshLeft },
		{kind: 'divider' },
		{kind: 'button', name: 'fullscreen',tips: "全屏", 		icon: FullScreen },
		{kind: 'divider' },
		{kind: 'button', name: 'help',		tips: "帮助", 		icon: Help },
	]

	const toolbarBtnClick = (item: any) => {
		emit('tool', item.name);
	};

	const lineChange = () => {
		emit('line', lineKind.value);
	}

</script>

