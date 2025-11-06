<template>
	<q-container :cardMode="getCardMode()" :customHeader="true">
		<template #header>
			<div class="layout-left">
				<el-select v-model="currFlow" value-key="id" class="mr10" placeholder="选择流程">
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

				<Tool @tool="toolbarBtnClick" />
			</div>
		</template>
		<el-main class="nopadding" v-loading="loading">
			<q-work-flow ref="workRef" v-if="designVisible" v-model="currFlow.nodeConfig" :GroupAPI="getGroup" :UserAPI="getUser" :RoleAPI="getRole" ></q-work-flow>
			<json-viewer v-else class="result-content-json" :value="currFlow.nodeConfig" copyable dark:show-array-index="false" :expand-depth="5" theme="json-viewer-theme"/>
		</el-main>
	</q-container>
</template>

<script setup lang="ts" name="askLeave">
	import { onMounted, ref, watch } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { GroupList, UserList } from './mock'
	import Tool from './tool.vue';
	import { ElMessage, ElMessageBox } from 'element-plus';
	import Cookies from 'js-cookie';
	import { useTagsViewRoutes } from '/@/stores/tagsViewRoutes';

	const loading = ref(false);
	const workRef = ref();
	const designVisible = ref(true);
	const flowList = ref([]);
	const currFlow = ref({});
	const stores = useTagsViewRoutes();

	onMounted(() => {
		const data : any = Cookies.get('custom-data-flow');
		if(data){
			flowList.value = JSON.parse(data);
		}
		if(flowList.value.length > 0) currFlow.value = flowList.value[0]
	});

	watch(
			() => currFlow.value,
			() => {
				doSave()
			},{
				deep: true
			}
	)

	const getGroup = async() => {
		return GroupList;
	}

	const getUser = async() => {
		return UserList;
	}

	const getRole = async() => {
		return GroupList;
	}

	const doNew = () => {
		if(!designVisible.value){
			ElMessage.warning('请先切换到设计模式');
			return
		}

		ElMessageBox.prompt('', '新增', {
			confirmButtonText: '确认',
			cancelButtonText: '取消',
			inputPlaceholder: '请输入自定义流程名称',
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
					const item = {
						id: flowList.value.length,
						name: value,
						nodeConfig: {
							nodeName: "发起人",
							type: 0,
							nodeRoleList: [],
							childNode: {}
						}
					}
					flowList.value.push(item);
					currFlow.value = item;
					doSave();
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
					Cookies.set('custom-data-flow', JSON.stringify(flowList.value));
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
		const filename = currFlow.value.name;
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
			case 'save':
				// 保存图片
				doSavePicture();
				break;
			case 'switch':
				// 切换视图
				designVisible.value = !designVisible.value;
				break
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
				stores.setCurrenFullscreen(true);
				break;
		}
	};

</script>
