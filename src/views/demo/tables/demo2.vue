<template>
	<q-container :cardMode="getCardMode()">
		<q-search :search="tableDict.demo2.search" @search="onSearch" ></q-search>
		<q-table-v2
				ref="tableRef"
				:row-key="tableDict.demo2.rowKey"
				:recordCount="state.total"
				:columns="tableDict.demo2.columns"
				:data="state.tableData"
				:isSerialNo="true"
				:tableName="tableDict.demo2.tableName"
				:globalTitle="tableDict.demo2.title"
				:cellStyle="cellStyle"
				@pageChange="onTablePageChange"
		>
			<template #status="scope">
				<el-tag type="success" v-if="scope.row.status === 1">启用</el-tag>
				<el-tag type="info" v-else>禁用</el-tag>
			</template>
		</q-table-v2>
	</q-container>
</template>

<script setup lang="ts" name="tableDemo2">
	import { reactive, onMounted, ref } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { getPostList } from '/@/api/system/post';
	import { tableDict } from '/@/config/dicts/table';

	const tableRef = ref();
	const state = reactive({
		total: 0,
		loading: false,
		tableData: [],
		param: {
			postName: '',
			status: '',
			postCode: '',
			pageNum: 1,
			pageSize: 10,
		},
	});

	// 搜索/重置点击时表单回调
	const onSearch = (data: EmptyObjectType) => {
		state.param = Object.assign({}, state.param, { ...data });
		tableRef.value?.pageReset();
	};

	// 获取列表数据
	const postList = () => {
		getPostList(state.param).then((res) => {
			state.tableData = res.data.postList ?? [];
			state.total = res.data.total;
		});
	};

	// 分页改变时回调
	const onTablePageChange = (page: TablePageType) => {
		state.param.pageNum = page.pageNum;
		state.param.pageSize = page.pageSize;
		postList();
	};

	// 设置单元格样式
	const cellStyle = ({ row, columnIndex }) => {
		if(columnIndex  == 2 && row.postCode === 'ceo'){
			return {
				color: 'red',
				fontWeight: 600,
				// background: 'blue'
			}
		}
	};

</script>
