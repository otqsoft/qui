<template>
	<div style="padding-top: 15px">
		<q-search :search="tableDict.tableDictManager.search" @search="onSearch" >
			<el-button icon="ele-Plus" size="default" type="success" class="ml10" @click="onOpenAddDict">
				新增字典
			</el-button>
		</q-search>
		<q-table-v2
				ref="tableRef"
				:row-key="tableDict.tableDictManager.rowKey"
				:recordCount="state.total"
				:columns="tableDict.tableDictManager.columns"
				:data="state.tableFilter"
				:isSerialNo="true"
				:footerVisible="false"
				:isSelection="false"
		>
			<template #opt="{row}">
				<el-button size="small" text type="primary" @click="onOpenEditDict(row)">修改</el-button>
				<el-divider direction="vertical" />
				<el-button size="small" text type="danger" @click="onRowDel(row)">删除</el-button>
			</template>
		</q-table-v2>

		<TableDictDlg
				ref="dlgRef"
				@save="doUpdate"
		/>
	</div>
</template>

<script setup lang="ts" name="designer-table">
	import { reactive, onMounted, defineAsyncComponent, ref, toRaw, getCurrentInstance } from 'vue';
	import { tableDict } from '/@/config/dicts/table';
	import { ElMessage, ElMessageBox } from 'element-plus';

	const TableDictDlg = defineAsyncComponent(() => import('./tableDialg.vue'));

	const dlgRef = ref();
	const { proxy } = <any>getCurrentInstance();
	const state = reactive({
		total: 0,
		loading: false,
		tableData: [],
		tableFilter: [],
		param: {
			pageNum: 1,
			pageSize: 10,
		},
	});

	const onOpenAddDict = () => {
		dlgRef.value.openDialog();
	};

	const onOpenEditDict = (row: any) => {
		dlgRef.value.openDialog(toRaw(row));
	};

	const onRowDel = (row: any) => {
		if (row) {
			let msg = `确认要删除表格字典【${row.title}】吗?`;
			ElMessageBox.confirm(msg, '提示', {
				confirmButtonText: '确认',
				cancelButtonText: '取消',
				type: 'warning',
			})
					.then(() => {
						// delete tableDict[row.tableName];
						state.tableData = state.tableData.filter(item => item['tableName'] !== row['tableName']);
						state.tableFilter = state.tableData;
						ElMessage.success('删除成功');
					})
					.catch(() => {});
		}
	};

	// 搜索/重置点击时表单回调
	const onSearch = (data: EmptyObjectType) => {
		if(data && data['title'] !== undefined){
			state.tableFilter = state.tableData.filter((item: any) => {
				let s1 = item['tableName']?.toLowerCase();
				let s2 = item['title']?.toLowerCase();
				let s3 = data['title']?.toLowerCase();
				return s1?.indexOf(s3) >= 0 || s2?.indexOf(s3) >= 0;
			});
			if(state.tableFilter.length > 0){
				proxy.$refs.tableRef.table().toggleRowSelection(state.tableFilter[0], true);
			}
		}else{
			state.tableFilter = state.tableData;
		}
	};

	const doUpdate = () => {
		state.tableData = [];
		for (let keys in tableDict) {
			var item : any = {};
			item['dictName'] = keys;
			item['tableName'] = tableDict[keys]['tableName'];
			item['rowKey'] = tableDict[keys]['rowKey'];
			item['title'] = tableDict[keys]['title'];
			state.tableData.push(item);
		}
		state.tableFilter = state.tableData;
	};

	onMounted(() => {
		doUpdate();
	});

</script>
