<template>
	<q-container :cardMode="getCardMode()">
		<q-search :search="tableDict.tableDict.search" @search="onSearch" >
			<el-button size="default" icon="ele-Plus" type="success" class="ml10" @click="onOpenAddDic">新增字典</el-button>
			<el-button size="default" icon="ele-Delete" type="danger" class="ml10" @click="onRowDel(null)">删除字典</el-button>
		</q-search>
		<q-table-v2
				ref="tableRef"
				:data="state.tableData"
				:row-key="tableDict.tableDict.rowKey"
				:recordCount="state.total"
				:columns="tableDict.tableDict.columns"
				:tableName="tableDict.tableDict.tableName"
				:globalTitle="tableDict.tableDict.title"
				:quickCustomColumn="true"
				:loading="state.loading"
				@pageChange="onTablePageChange"
		>
			<template #dictType="scope">
				<el-link :href="'/#/params/dict/data/list/' + scope.row.dictType" class="link-type">
					{{ scope.row.dictType }}
				</el-link>
			</template>
			<template #status="scope">
				<el-tag type="success" v-if="scope.row.status === 1">启用</el-tag>
				<el-tag type="info" v-else>禁用</el-tag>
			</template>
			<template #opt="{row}">
				<el-button size="small" text type="primary" @click="onOpenEditDic(row)">修改</el-button>
				<el-divider direction="vertical" />
				<el-button size="small" text type="danger" @click="onRowDel(row)">删除</el-button>
			</template>
		</q-table-v2>

		<EditDic ref="editDicRef" @typeList="getTableData" />
	</q-container>
</template>

<script setup lang="ts" name="systemDic">
	import { reactive, onMounted, ref, defineAsyncComponent, computed } from 'vue';
	import { ElMessageBox, ElMessage, FormInstance } from 'element-plus';
	import { deleteType, getTypeList } from '/@/api/system/dict/type';
	import { getCardMode } from '/@/utils/common';
	import { TableDictColumn, TableDictModel } from '/@/types/model';
	import { tableDict } from '/@/config/dicts/table';
	import API from '/@/api';

	// 引用组件
	const EditDic = defineAsyncComponent(() => import('/@/views/system/dict/component/editDic.vue'));

	const tableRef = ref();
	const editDicRef = ref();
	const state = reactive<TableDictModel>({
		ids: [],
		total: 0,
		loading: false,
		tableData: [],
		param: {
			pageNum: 1,
			pageSize: 10,
			dictName: '',
			dictType: '',
			status: '',
			dateRange: [],
		},
	});

	// 搜索点击时表单回调
	const onSearch = (data: EmptyObjectType) => {
		state.param = Object.assign({}, state.param, { ...data });
		tableRef.value?.pageReset();
	};

	// 分页改变时回调
	const onTablePageChange = (page: TablePageType) => {
		state.param.pageNum = page.pageNum;
		state.param.pageSize = page.pageSize;
		getTableData();
	};

	const getTableData = () => {
		state.loading = true;
		getTypeList(state.param).then((res: any) => {
			state.tableData = res.data.dictTypeList ?? [];
			state.total = res.data.total;
			state.loading = false;
		});

		setTimeout(() => {
			state.loading = false;
		}, 1000)
	};
	// 打开新增字典弹窗
	const onOpenAddDic = () => {
		editDicRef.value.openDialog();
	};
	// 打开修改字典弹窗
	const onOpenEditDic = (row: TableDictColumn) => {
		editDicRef.value.openDialog(row);
	};
	const onFilterTag = (value: any, row: any) => {
		return row.status === value;
	};
	// 删除字典
	const onRowDel = (row: TableDictColumn) => {
		let msg = '确认要删除所选数据？';
		let ids: number[] = [];
		if (row) {
			msg = `确认要删除字典【${row.dictName}】吗?`;
			ids = [row.dictId];
		} else {
			ids = tableRef.value.getSelectlist('dictId');
		}
		if (ids.length === 0) {
			ElMessage.error('请选择要删除的数据。');
			return;
		}

		ElMessageBox.confirm(msg, '提示', {
			confirmButtonText: '确认',
			cancelButtonText: '取消',
			type: 'warning',
		})
			.then(() => {
				deleteType(ids).then(() => {
					ElMessage.success('删除成功');
					getTableData();
				});
			})
			.catch(() => {});
	};
	// 页面加载时
	onMounted(async() => {
		getTableData();
	});

</script>
