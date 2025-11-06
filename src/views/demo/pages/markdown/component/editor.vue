<template>
	<div class="markdown-body">
		<v-md-editor
				v-model="state.content"
				height="calc(100% - 50px)"
				left-toolbar="undo redo clear | h bold italic strikethrough quote | ul ol table hr | link image code | emoji | tip | save"
				right-toolbar="preview sync-scroll fullscreen"
				:disabled-menus="[1]"
				:include-level="[1, 2, 3, 4, 5, 6]"
				@save="saveArticle"
				@upload-image="handleUploadImage"
		>
		</v-md-editor>
	</div>
</template>

<script setup lang="ts" name="markdown">
	import { reactive } from 'vue';

	const state = reactive({
		content: "# Q-UI\n" +
				"![](/images/logo.png){{{width=\"128\" height=\"auto\"}}}\n" +
				"## 平台简介\n" +
				"- 基于全新Go Frame 2.3+Vue3+Element Plus开发的全栈前后端分离的管理系统\n" +
				"- 前端采用vue-next-admin 、Vue、Element UI\n" +
				"\n" +
				"::: tip\n" +
				"  VUE3 后台管理框架模板\n" +
				":::"
	});

	const saveArticle = () => {

	};

	const handleUploadImage = (event:any, insertImage:any, files:any) => {

	};

</script>

<style scoped lang="scss">
	.markdown-body {
		height: 100%;

		::-webkit-scrollbar {
			width: 5px;
			height: 5px;
		}
		:deep(.v-md-editor__toolbar) {
			display: flex;
			justify-content: space-between;
			align-items: center;
			height: 32px;
			margin-top: 10px;
			ul {
				padding: 5px;
				li:first-child {
					margin-top: 4px;
				}
			}
		}
	}
</style>