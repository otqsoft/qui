<template>
	<q-container :cardMode="getCardMode()">
		<q-filter :filters="tableDict.tableOperDict.filter" :titleWidth="90" @filter="doFilter">
		</q-filter>

		<q-table
				ref="tableRef"
				:data="state.tableData"
				:recordCount="state.total"
				:isSelection="false"
				@pageChange="onTablePageChange"
		>
			<el-table-column label="日志编号" prop="operId" min-width="100px" />
			<el-table-column label="系统模块" prop="title" min-width="100px" />
			<el-table-column label="请求方式" prop="requestMethod" min-width="100px" >
				<template #default="{row}">
					<q-tag v-if="row.requestMethod === 'GET'">{{ selectDictLabel(sys_oper_log_type, row.requestMethod) }} </q-tag>
					<q-tag type="success" v-if="row.requestMethod === 'POST'">{{ selectDictLabel(sys_oper_log_type, row.requestMethod) }} </q-tag>
					<q-tag type="warning" v-if="row.requestMethod === 'PUT'">{{ selectDictLabel(sys_oper_log_type, row.requestMethod) }} </q-tag>
					<q-tag type="danger" v-if="row.requestMethod === 'DELETE'">{{ selectDictLabel(sys_oper_log_type, row.requestMethod) }} </q-tag>
				</template>	
			</el-table-column>
			<el-table-column label="操作人员" prop="operName" min-width="100px" />
			<el-table-column label="部门名称" prop="deptName" min-width="150px" />
			<el-table-column label="请求URL" prop="operUrl" min-width="200px" show-overflow-tooltip />
			<el-table-column label="主机地址" prop="operIp" min-width="100px" />
			<el-table-column label="操作地点" prop="operLocation" min-width="100px" />
			<el-table-column label="操作时间" align="center" prop="operTime" min-width="180px">
				<template #default="scope">
					<span>{{ proxy.parseTime(scope.row.operTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
				</template>
			</el-table-column>
		</q-table>
	</q-container>
</template>

<script setup lang="ts" name="testTableFilter">
	import { ItemOptions } from '/@/api/items';
	import { reactive, onMounted, getCurrentInstance } from 'vue';
	import { listSysOperLog } from '/@/api/system/monitor/operLog';
	import { getCardMode, selectDictLabel } from '/@/utils/common';
	import { TableOperLogsColumn, TableOperLogsModel } from '/@/types/model';
	import { tableDict } from '/@/config/dicts/table';

	const { proxy } = <any>getCurrentInstance();

	// 字典选项数据
	const { sys_oper_log_type } = proxy.useDict('sys_oper_log_type');

	const state = reactive<TableOperLogsModel>({
		ids: [],
		operIds: [],
		total: 0,
		loading: false,
		tableData: [],
		param: {
			pageNum: 1,
			pageSize: 10,
			title: undefined,
			requestMethod: undefined,
			operName: undefined,
			status: undefined,
			dateRange: [],
		},
	});

	// 分页改变时回调
	const onTablePageChange = (page: TablePageType) => {
		state.param.pageNum = page.pageNum;
		state.param.pageSize = page.pageSize;
		getTableData();
	};

	// 页面加载时
	onMounted(() => {
		// getTableData();
	});

	// 获取列表数据
	const getTableData = () => {
		listSysOperLog(state.param).then((res: any) => {
			let list = res.data.list ?? [];
			state.tableData = list ?? [];
			state.total = res.data.total;
		});
	};

	// 过滤数据
	const doFilter = (v: any) => {
		state.param = Object.assign({}, state.param, { ...v });
		getTableData();
	};
	
</script>

<style lang="scss" scoped>
	.colBlock {
		display: block;
	}
	.colNone {
		display: none;
	}
</style>
