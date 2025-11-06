<template>
	<q-container :cardMode="getCardMode()" class="back-container">
		<el-tabs v-model="activePage" >
			<el-tab-pane label="markdown 编辑" name="editor">
				<EditView />
			</el-tab-pane>
			<el-tab-pane label="markdown 预览" name="previewex">
				<PreView2 />
			</el-tab-pane>
			<el-tab-pane label="showdown 预览" name="preview">
				<PreView />
			</el-tab-pane>
		</el-tabs>
	</q-container>
</template>

<script setup lang="ts" name="markdown">
	import { ref } from 'vue';
	import { getCardMode } from '/@/utils/common';

	import PreView from './component/preview.vue';
	import PreView2 from './component/previewex.vue';
	import EditView from './component/editor.vue';

	const activePage = ref('editor');

</script>

<style scoped lang="scss">
	.back-container {
		:deep(.el-tabs__item) {
			min-width: 150px;
		}
		:deep(.el-tabs__header) {
			margin: 0 !important;
		}
	}
</style>