<template>
	<div class="markdown-body">
		<v-md-preview :text="state.content"></v-md-preview>
	</div>
</template>

<script setup lang="ts" name="markdown-preview">
	import { reactive } from 'vue';

	const state = reactive({
		content: "# Q-UI\n" +
				"<img src=\"/images/logo.png\" style='height: 160px; width: 160px'/>\"\n" +
				"## 平台简介\n" +
				"- 基于全新Go Frame 2.3+Vue3+Element Plus开发的全栈前后端分离的管理系统\n" +
				"- - 前端采用vue-next-admin 、Vue、Element UI\n"
	});
</script>

<style scoped lang="scss">
	.markdown-body {
		padding: 0 15px;
		pre {
			background-color: var(--el-bg-color);
			color: var(--el-text-color-primary);
		}
	}
</style>