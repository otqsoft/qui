<template>
	<q-container :cardMode="getCardMode()" class="back-container">
		<el-tabs v-model="activePage" >
			<el-tab-pane label="测试预览" name="test">
				<div style="padding: 0 15px">
					<div class="layout-head">
						<el-radio-group v-model="state.kind" size="default">
							<el-radio-button label="0">Word文件</el-radio-button>
							<el-radio-button label="1">Excel文件</el-radio-button>
							<el-radio-button label="2">PDF文件</el-radio-button>
							<el-radio-button label="3">图片文件</el-radio-button>
							<el-radio-button label="4">视频文件</el-radio-button>
						</el-radio-group>
					</div>
					<div id="bodyContainer">
						<DocxPreview v-if="state.kind == '0'"/>
						<XlsxPreview v-if="state.kind == '1'"/>
						<PDFPreview v-if="state.kind == '2'"/>
						<IMGPreview v-if="state.kind == '3'"/>
						<VideoPreview v-if="state.kind == '4'"/>
					</div>
				</div>
			</el-tab-pane>
			<el-tab-pane label="组件预览" name="comp">
				<div class="component-style">
					<el-input v-model="url1" clearable placeholder="请选择一个wrod文件地址">
						<template #append>
							<el-button icon="ele-Search" @click="open(url1, 'docx')">预览(word)</el-button>
						</template>
					</el-input>
					<el-input v-model="url2" clearable placeholder="请选择一个excel文件地址">
						<template #append>
							<el-button icon="ele-Search" @click="open(url2, 'xlsx')">预览(excel)</el-button>
						</template>
					</el-input>
					<el-input v-model="url3" clearable placeholder="请选择一个pdf文件地址">
						<template #append>
							<el-button icon="ele-Search" @click="open(url3, 'pdf')">预览(pdf)</el-button>
						</template>
					</el-input>

					<q-img-preview :imageList="state.imageList"></q-img-preview>
				</div>

				<q-file-preview ref="previewRef"></q-file-preview>
			</el-tab-pane>
		</el-tabs>
	</q-container>
</template>

<script setup lang="ts" name="filePreview">
	import { defineAsyncComponent, reactive, ref } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import sysConfig from '/@/config'

	// 引入组件
	const DocxPreview = defineAsyncComponent(() => import('/@/views/demo/preview/component/docxPreview.vue'));
	const XlsxPreview = defineAsyncComponent(() => import('/@/views/demo/preview/component/xlsxPreview.vue'));
	const PDFPreview = defineAsyncComponent(() => import('/@/views/demo/preview/component/pdfPreview.vue'));
	const IMGPreview = defineAsyncComponent(() => import('/@/views/demo/preview/component/imgPreview.vue'));
	const VideoPreview = defineAsyncComponent(() => import('/@/views/demo/preview/component/videoPreview.vue'));

	const activePage = ref('test');
	const url1 = ref(sysConfig.API_URL + 'files/test.docx');
	const url2 = ref(sysConfig.API_URL + 'files/test.xlsx');
	const url3 = ref(sysConfig.API_URL + 'files/test.pdf');
	const previewRef = ref();
	const state = reactive({
		kind: '0',
		imageList: [
			'https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg',
			'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg',
			'https://fuss10.elemecdn.com/0/6f/e35ff375812e6b0020b6b4e8f9583jpeg.jpeg',
			'https://fuss10.elemecdn.com/9/bb/e27858e973f5d7d3904835f46abbdjpeg.jpeg',
			'https://fuss10.elemecdn.com/d/e6/c4d93a3805b3ce3f323f7974e6f78jpeg.jpeg',
			'https://fuss10.elemecdn.com/3/28/bbf893f792f03a54408b3b7a7ebf0jpeg.jpeg',
			'https://fuss10.elemecdn.com/2/11/6535bcfb26e4c79b48ddde44f4b6fjpeg.jpeg',
		],
	});

	const open = (url: string, type: string) => {
		previewRef.value?.open(url, type)
	};

</script>

<style scoped lang="scss">
	.back-container {
		.layout-head {
			height: 42px;
			margin-bottom: 10px;
		}
		.component-style {
			padding: 0 50px 0 15px;
			line-height: 50px;
			:deep(.el-button) {
				width: 150px !important;
			}
		}

		:deep(.el-tabs__item) {
			min-width: 120px;
		}
	}
</style>
