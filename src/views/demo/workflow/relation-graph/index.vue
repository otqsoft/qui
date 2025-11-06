<template>
	<q-container :cardMode="getCardMode()" >
		<div style="height: calc(100vh - 60px); padding: 0 10px;">
			<RelationGraph
					ref="graphRef"
					:options="graphOptions"
					:on-node-click="onNodeClick"
					:on-line-click="onLineClick"
			>
				<template #node="{node}">
					<div style="width: 80px; height: 80px; background: #ff9700; border-radius: 50%">
						<SvgIcon :name="node.data.icon" style="font-size: 42px; padding-top: 32px;" />
					</div>
				</template>
				<template #graph-plug>
					<div class="c-my-panel">
						<el-radio-group v-model="lineShape" size="mini" @change="updateGraphOptions">
							<el-radio-button :label="1">直线</el-radio-button>
							<el-radio-button :label="2">曲线1</el-radio-button>
							<el-radio-button :label="3">曲线2</el-radio-button>
							<el-radio-button :label="4">折线</el-radio-button>
							<el-radio-button :label="5">曲线5</el-radio-button>
						</el-radio-group>
					</div>
				</template>
			</RelationGraph>
		</div>
	</q-container>
</template>

<script setup lang="ts" name="relation-graph-demo">
	import { onMounted, ref, watch } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import RelationGraph from 'relation-graph/vue3'

	const graphRef = ref();
	const lineShape = ref(2);
	const graphOptions = {
		allowSwitchLineShape: true,
		allowSwitchJunctionPoint: true,
		toolBarVersion: 'v1',
		'layouts': [
			{
				'label': '布局1',
				'layoutName': 'center',
				'layoutClassName': 'seeks-layout-center',
				useLayoutStyleOptions: true,
				'defaultNodeWidth': 50,
				'defaultNodeHeight': 50,
				defaultNodeBorderWidth: 0,
				defaultNodeColor: 'rgba(238, 178, 94, 1)',
				defaultLineShape: 1
			},
			{
				'label': '布局2',
				'layoutName': 'tree',
				'layoutClassName': 'seeks-layout-center',
				useLayoutStyleOptions: true,
				'from': 'top',
				'defaultNodeWidth': 30,
				'defaultNodeHeight': 100,
				'defaultJunctionPoint': 'tb',
				'defaultNodeShape': 1,
				'defaultLineShape': 4,
				'defaultNodeBorderWidth': 0,
				'defaultLineColor': 'rgba(0, 186, 189, 1)',
				'defaultNodeColor': 'rgba(0, 206, 209, 1)',
				'min_per_width': 40,
				'max_per_width': 70,
				'min_per_height': 200
			},
			{
				'label': '布局3',
				'layoutName': 'tree',
				'layoutClassName': 'seeks-layout-center',
				useLayoutStyleOptions: true,
				'from': 'left',
				'defaultNodeWidth': 100,
				'defaultNodeHeight': 30,
				'defaultJunctionPoint': 'lr',
				'defaultNodeShape': 1,
				'defaultLineShape': 3,
				'defaultNodeBorderWidth': 0,
				'defaultLineColor': '#cccccc',
				'defaultNodeColor': '#43a2f1',
				'min_per_width': 200,
				'max_per_width': 400,
				'min_per_height': 40,
				'max_per_height': 70
			}
		],
		defaultJunctionPoint: 'border'
	}

	const __graph_json_data = {
		'rootId': 'a',
		'nodes': [
			{ 'id': 'a', 'text': 'a', data: { icon: 'ele-HelpFilled' } },
			{ 'id': 'b', 'text': 'b', data: { icon: 'ele-Share' } },
			{ 'id': 'b1', 'text': 'b1', data: { icon: 'ele-Compass' } },
			{ 'id': 'b1-1', 'text': 'b1-1', data: { icon: 'ele-Share' } },
			{ 'id': 'b1-2', 'text': 'b1-2', data: { icon: 'ele-Compass' } },
			{ 'id': 'b1-3', 'text': 'b1-3', data: { icon: 'ele-Share' } },
			{ 'id': 'b1-4', 'text': 'b1-4', data: { icon: 'ele-Compass' } },
			{ 'id': 'b1-5', 'text': 'b1-5', data: { icon: 'ele-Compass' } },
			{ 'id': 'b1-6', 'text': 'b1-6', data: { icon: 'ele-Share' } },
			{ 'id': 'b2', 'text': 'b2', data: {icon:'ele-Compass' }},
			{ 'id': 'b2-1', 'text': 'b2-1', data: {icon:'ele-HelpFilled'} },
			{ 'id': 'b2-2', 'text': 'b2-2', data: {icon:'ele-HelpFilled'} },
			{ 'id': 'c', 'text': 'c', data: { icon: 'ele-HelpFilled' } },
			{ 'id': 'c1', 'text': 'c1', data: { icon: 'ele-Compass' } },
			{ 'id': 'c2', 'text': 'c2', data: { icon: 'ele-HelpFilled' } },
			{ 'id': 'c3', 'text': 'c3', data: { icon: 'ele-Share' } }
		],
		'lines': [
			{ 'from': 'a', 'to': 'b', text: 'test' },
			{ 'from': 'b', 'to': 'b1', text: 'test' },
			{ 'from': 'b1', 'to': 'b1-1', text: '' },
			{ 'from': 'b1', 'to': 'b1-2', text: '' },
			{ 'from': 'b1', 'to': 'b1-3', text: '' },
			{ 'from': 'b1', 'to': 'b1-4', text: '' },
			{ 'from': 'b1', 'to': 'b1-5', text: '' },
			{ 'from': 'b1', 'to': 'b1-6', text: '' },
			{ 'from': 'b', 'to': 'b2', text: '' },
			{ 'from': 'b2', 'to': 'b2-1', text: '' },
			{ 'from': 'b2', 'to': 'b2-2', text: '' },
			{ 'from': 'a', 'to': 'c', text: '' },
			{ 'from': 'c', 'to': 'c1', text: '' },
			{ 'from': 'c', 'to': 'c2', text: '' },
			{ 'from': 'c', 'to': 'c3', text: '' }]
	};

	onMounted(() => {
		graphRef.value.setJsonData(__graph_json_data, (graphInstance: any) => {
			// 图谱初始化完成
		})
	})

	const updateGraphOptions = (line : any) => {
		graphRef.value.getInstance().options.defaultLineShape = lineShape;
	}

	const onNodeClick = (node: any) => {

	}

	const onLineClick = (line: any) => {

	}

</script>

<style lang="scss">
</style>