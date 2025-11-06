<template>
	<q-container :cardMode="getCardMode()" :customHeader="true" :boxPadding="0">
		<template #header>
			<div class="layout-left">
				<el-select v-model="currData" value-key="id" class="mr10" placeholder="选择大屏" >
					<el-option
							v-for="item in dataList"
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

				<Tool @tool="toolbarBtnClick">
					<template #append>
						<el-dropdown>
							<span>
								视图
								<el-icon class="el-icon--right">
									<ele-ArrowDown />
								</el-icon>
							</span>
							<template #dropdown>
								<el-dropdown-menu style="padding-left: 10px">
									<el-checkbox v-model="compVisible" label="组件列表" />
									<el-checkbox v-model="attrVisible" label="属性列表" />
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>
				</Tool>
			</div>
		</template>
		<el-container class="datav-container">
			<Work ref="workRef" v-model="currData.params" :compVisible="compVisible" :attrVisible="attrVisible"/>
		</el-container>
	</q-container>
</template>

<script setup lang="ts" name="datav-design">
	import { onMounted, ref, watch } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import Tool from './tool/index.vue';
	import Work from './widgets/work.vue';
	import { ElMessage, ElMessageBox } from 'element-plus';
	import Cookies from 'js-cookie';
	import { useTagsViewRoutes } from '/@/stores/tagsViewRoutes';

	const workRef = ref();
	const dataList = ref([]);
	const currData = ref({} as any);
	const stores = useTagsViewRoutes();
	const compVisible = ref(true);
	const attrVisible = ref(true);

	onMounted(() => {
		const data : any = Cookies.get('custom-datav');
		if(data){
			dataList.value = JSON.parse(data);
		}
		if(dataList.value.length > 0) currData.value = dataList.value[0]
	})

	watch(
			() => currData.value,
			() => {
				doSave()
			},{
				deep: true
			}
	)

	const doNew = () => {
		ElMessageBox.prompt('', '新增', {
			confirmButtonText: '确认',
			cancelButtonText: '取消',
			inputPlaceholder: '请输入自定义大屏名称',
			inputPattern: /\S/,
			inputErrorMessage: '名称不能为空'
		})
				.then(({ value }) => {
					if (!value || value == '') {
						ElMessage.success('名称不能为空');
						return;
					}
					let flag = dataList.value.some((item: any) => item.name == value);
					if(flag){
						ElMessage.error(`名称${value}已经存在`);
						return;
					}

					currData.value.name = value;
					dataList.value.push(currData.value);
					doSave();
				})
				.catch(() => {});
	};

	const doDel = (item: any) => {
		ElMessageBox.confirm(`确认要删除名称为【${item.name}】的大屏吗?`, '警告', {
			confirmButtonText: '确认',
			cancelButtonText: '取消',
			type: 'warning',
		})
				.then(() => {
					dataList.value = dataList.value.filter((it: any) => it.name !== item.name );
					currData.value = {
						id: Date.now(),
						name: '',
						params: {
							backWidth: 1920,
							backHeight: 1080,
							backImage: '',
							layouts : []
						}
					}
					doSave();
				})
				.catch(() => {});
	};

	const doSave = () => {
		try {
			new Promise(() => {
				setTimeout(()=>{
					Cookies.set('custom-datav', JSON.stringify(dataList.value));
					// ElMessage.success('更新成功');
				},500);
			});
		}catch(error){
			ElMessage.error('保存失败');
		}
	};

	const createDownload = (content: any, filename: string) => {
		const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
		const link = document.createElement('a');
		if (link.download !== undefined) {
			const url = URL.createObjectURL(blob);
			link.setAttribute('href', url);
			link.setAttribute('download', filename);
			link.style.visibility = 'hidden';
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
		}
	};

	const toolbarBtnClick = (name: string) => {
		switch (name) {
			case 'new':
				// 新增
				currData.value = {
					id: Date.now(),
					name: '',
					params: {
						backWidth: 1920,
						backHeight: 1080,
						backImage: '',
						layouts : []
					}
				}
				doNew();
				break;
			case 'save':
				if(!currData.value.name){
					doNew();
				}
				break;
			case 'download':
				// 下载
				if(currData.value){
					let content = JSON.stringify(currData.value.params, null, 2)
					createDownload(content, currData.value.name + '.json')
				}
				break;
			case 'preview':
				// 预览
				window.open('#/datav-preview?params=' + encodeURIComponent(JSON.stringify(currData.value.params)) );
				break;
			case 'fullscreen':
				// 全屏
				stores.setCurrenFullscreen(true);
				break;
		}
	};

</script>
