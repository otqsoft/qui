<template>
	<div class="markdown-body">
		 <pre
				 v-html="state.text"
		 />
	</div>
</template>

<script setup lang="ts" name="markdown-preview">
	import { reactive, getCurrentInstance, onMounted } from 'vue';
	import showdown from 'showdown';
	import 'github-markdown-css/github-markdown.css';

	const converter = new showdown.Converter();
	// 支持解析表格
	// converter.setOption("tables", true);

	const { proxy } = <any>getCurrentInstance();
	const state = reactive({
		text: ''
	});

	onMounted(() => {
		// console.log("showdown options", converter.getOptions(), showdown.getDefaultOptions());
		let v = "# Q-UI\n" +
				"\n" +
				"<img src=\"/images/logo.png\" style='height: 160px; width: 160px'/>\"\n" +
				"\n" +
				"## 平台简介\n" +
				"\n" +
				"- 基于全新Go Frame 2.3+Vue3+Element Plus开发的全栈前后端分离的管理系统\n" +
				"- 前端采用vue-next-admin 、Vue、Element UI"

		state.text = converter.makeHtml(v);
	});
</script>

<style scoped lang="scss">
	.markdown-body {
		padding: 0 15px;
		background-color: var(--el-bg-color);
		pre {
			background-color: var(--el-bg-color);
			color: var(--el-text-color-primary);
		}
	}
</style>