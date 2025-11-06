<template>
	<q-container :cardMode="getCardMode()" :customHeader="true" :boxPadding="0">
		<template #header>
			<div class="layout-left">
				<el-select v-model="currFlow" value-key="id" class="mr10" placeholder="选择工作流" >
					<el-option
							v-for="item in flowList"
							:key="item.id"
							:label="item.name"
							:value="item"
					>
						<div class="layout-between" style="margin-left: -15px; margin-right: -25px">
							<span>{{ item.name }}</span>
							<el-button type="primary" circle plain icon="el-icon-delete" size="small" style="padding-left: 10px" @click="doDel(item)"></el-button>
						</div>
					</el-option>
				</el-select>

				<Tool @tool="toolbarBtnClick" @line="lineChange" :designMode="designVisible"/>
			</div>
		</template>
		<el-container class="workflow-container" v-loading="loading">
			<Work ref="workRef" v-if="designVisible" v-model="currFlow.data"/>
			<json-viewer v-else class="result-content-json" :value="currFlow.data" copyable dark:show-array-index="false" :expand-depth="5" theme="json-viewer-theme"/>
		</el-container>

		<Help ref="helpRef" />
	</q-container>
</template>

<script setup lang="ts" name="workflow">
	import { onMounted, ref, watch } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import Tool from './tool/index.vue';
	import Help from './tool/help.vue';
	import Work from './work.vue';
	import { ElMessage, ElMessageBox } from 'element-plus';
	import Cookies from 'js-cookie';

	const loading = ref(false);
	const workRef = ref();
	const helpRef = ref();
	const designVisible = ref(true);
	const flowList = ref([]);
	const currFlow = ref({});

	watch(
		() => currFlow.value,
		() => {
			doSave();
		},{
			deep: true
		}
	)

	onMounted(() => {
		const data : any = Cookies.get('custom-data-workflow');
		if(data){
			flowList.value = JSON.parse(data);
		}
		if(flowList.value.length > 0) {
			currFlow.value = flowList.value[0];
		} else {
			setTimeout(() => {
				doAdd('测试流程');
			}, 500)
		}
	})

	const doAdd = (nodeName: string) => {
		const item = {
			id: flowList.value.length,
			name: nodeName,
			data: {
				nodeList: [],
				lineList: [],
			}
		}
		flowList.value.push(item);
		currFlow.value = item;
		doSave();
	};

	const doNew = () => {
		if(!designVisible.value){
			ElMessage.warning('请先切换到设计模式');
			return
		}

		ElMessageBox.prompt('', '新增', {
			confirmButtonText: '确认',
			cancelButtonText: '取消',
			inputPlaceholder: '请输入自定义工作流名称',
			inputPattern: /\S/,
			inputErrorMessage: '名称不能为空'
		})
				.then(({ value }) => {
					if (!value || value == '') {
						ElMessage.success('名称不能为空');
						return;
					}
					let flag = flowList.value.some((item: any) => item.name == value);
					if(flag){
						ElMessage.error(`名称${value}已经存在`);
						return;
					}
					doAdd(value);
				})
				.catch(() => {});
	};

	const doDel = (item: any) => {
		ElMessageBox.confirm(`确认要删除名称为【${item.name}】的流程吗?`, '警告', {
			confirmButtonText: '确认',
			cancelButtonText: '取消',
			type: 'warning',
		})
				.then(() => {
					flowList.value = flowList.value.filter((it: any) => it.id !== item.id );
					currFlow.value = {}
					doSave();
				})
				.catch(() => {});
	};

	const doSave = () => {
		try {
			new Promise(() => {
				setTimeout(()=>{
					const data = JSON.stringify(flowList.value);
					Cookies.set('custom-data-workflow', data);
					// ElMessage.success('更新成功');
				},500);
			});
		}catch(error){
			ElMessage.error('保存失败');
		}
	};

	const doSavePicture = () => {
		if(!designVisible.value){
			ElMessage.warning('请先切换到设计模式');
			return
		}

		loading.value = true;
		let flow : any = currFlow.value || {};
		const filename = flow?.name;
		workRef?.value.savePicture(filename);
		setTimeout(() => {
			loading.value = false;
		}, 2000);
	};

	const doZoom = (val: number) => {
		if(!designVisible.value){
			ElMessage.warning('请先切换到设计模式');
			return
		}

		workRef?.value.scale(val)
	}

	const toolbarBtnClick = (name: string) => {
		switch (name) {
			case 'new':
				// 新增
				doNew();
				break;
			case 'delete':
				// 删除
				if(designVisible.value) {
					workRef?.value.onToolDel();
				}
				break;
			case 'savepic':
				// 保存图片
				doSavePicture();
				break;
			case 'switch':
				// 切换视图
				designVisible.value = !designVisible.value;
				if(designVisible.value){
					setTimeout(() => {
						let flow : any = currFlow.value || {};
						workRef?.value.setJsplumbData(flow?.data);
					}, 500)
				}
				break
			case 'copy':
				// 复制
				if(!designVisible.value){
					ElMessage.warning('请先切换到设计模式');
					return
				}
				workRef?.value.onToolCopy();
				break;
			case 'zoomin':
				// 放大
				doZoom(1);
				break;
			case 'zoomout':
				// 缩小
				doZoom(0);
				break;
			case 'restore':
				// 还原
				doZoom(-1);
				break;
			case 'fullscreen':
				// 全屏
				workRef?.value.onToolFullscreen();
				break;
			case 'help':
				// 帮助
				helpRef.value?.open();
				break;
		}
	};

	const lineChange = (kind: string) => {
		workRef?.value.setLineKind(kind);
	};

</script>

<style lang="scss">
	.result-content-json {
		width: 100%;
	}
</style>