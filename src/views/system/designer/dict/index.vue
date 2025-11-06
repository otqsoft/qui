<template>
	<q-container :cardMode="getCardMode()">
		<el-tabs v-model="activePage" class="dict-designer-style">
			<el-tab-pane label="表格字典" name="table">
				<TableDict />
			</el-tab-pane>
			<el-tab-pane label="数据字典" name="dict">
				<DataDict />
			</el-tab-pane>
		</el-tabs>
	</q-container>
</template>

<script setup lang="ts" name="dict_designer">
	import { ref, defineAsyncComponent } from 'vue';
	import { getCardMode } from '/@/utils/common';

	const TableDict = defineAsyncComponent(() => import('./component/tableDict.vue'));
	const DataDict = defineAsyncComponent(() => import('./component/dataDict.vue'));

	const activePage = ref('table');
</script>

<style scoped lang="scss">
	.dict-designer-style {
		height: 100%;
		width: 100%;
		:deep(.el-tabs__item) {
			min-width: 100px;
		}
		:deep(.el-tabs__header) {
			margin: 0 !important;
		}
	}
</style>
