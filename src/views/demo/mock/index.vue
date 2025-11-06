<template>
	<q-container :cardMode="getCardMode()">
		<div class="ml10 mb10">
			<el-button size="default" type="primary" class="ml10" icon="ele-Search" @click="getTableData">查询</el-button>
			<el-button size="default" type="danger" @click="onReset" icon="ele-Delete" >清空</el-button>
		</div>
		<q-table
				ref="tableRef"
				row-key="operId"
				:data="state.tableData"
				:recordCount="state.total"
				:isSelection="false"
				@pageChange="onTablePageChange"
		>
			<el-table-column label="F1" prop="F1" width="100px" />
			<el-table-column label="F2" prop="F2" width="200px" />
			<el-table-column label="F3" prop="F3" width="120px" />
			<el-table-column label="OPT" align="center" width="200px" fixed="right">
				<template #default="scope">
				</template>
			</el-table-column>
		</q-table>
	</q-container>
</template>

<script setup lang="ts" name="report-preview">
	import { reactive, onMounted, ref, getCurrentInstance } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { getMockData } from '/@/api/mock';
	import modules from '/@/api';

	const { proxy } = <any>getCurrentInstance();
	const state = reactive({
		total: 0,
		loading: false,
		tableData: [],
		param: {
			code: "CODE_TEST",
			pageNum: 1,
			pageSize: 10,
			params: {
				"USER" :"A"
			}
		},
	});

	// 分页改变时回调
	const onTablePageChange = (page: TablePageType) => {
		state.param.pageNum = page.pageNum;
		state.param.pageSize = page.pageSize;
		getTableData();
	};

	onMounted(() => {
	});

	const getTableData = () => {
		// getMockData(state.param).then((resp: any) => {
		// 	state.tableData = resp.data || []
		// });

		proxy.$API.test.mock.post(state.param).then((resp: any) => {
			state.tableData = resp.data || []
		})
	};

	const onReset = () => {
		state.tableData = [];
	};

</script>

<style scoped lang="scss">
	
</style>
