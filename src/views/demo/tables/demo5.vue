<template>
	<q-container :cardMode="getCardMode()">
		<q-search :search="search" @search="onSearch" >
		</q-search>
		<q-table
				ref="tableRef"
				row-key="operId"
				:recordCount="state.total"
				:data="state.tableData"
				:isSerialNo="false"
				:isSelection="false"
				:showHeader="false"
				:footerButton="false"
				class="table-box"
				@pageChange="onTablePageChange"
		>
			<el-table-column label="日志信息" >
				<template #default="scope">
					<div class="table-box-item">
						<img :src="logo" class="table-box-item-icon" />
						<div class="table-box-item-content">
							<el-row type="flex" class="table-box-item-content-desc">
								<el-space wrap>
									<span>{{ scope.row.deptName }}</span>
									<el-tag size="small" >{{ scope.row.operId }}</el-tag>
									<el-tag size="small" type="info" >{{ scope.row.operName }}</el-tag>
									<el-tag size="small" type="danger" v-if="scope.row.title !== ''">{{ scope.row.title }}</el-tag>
								</el-space>
							</el-row>
							<el-row class="table-box-item-content-text">
								<el-tag size="small" type="success" v-if="scope.row.requestMethod !== ''">{{ scope.row.requestMethod }}</el-tag>
								<span>{{ scope.row.operUrl }}</span>
							</el-row>
							<el-row class="table-box-item-content-desc-ex">
								<el-space>
									<span>{{ scope.row.operLocation }}</span>
									<span>{{ scope.row.operTime }}</span>
								</el-space>
							</el-row>
						</div>
					</div>
				</template>
			</el-table-column>
			<el-table-column label="操作" align="center" width="100px" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" text @click="handleView(scope.row)" v-auth="'api/v1/system/sysOperLog/view'">详情</el-button>
				</template>
			</el-table-column>
		</q-table>
		<apiV1SystemSysOperLogDetail
			ref="detailRef"
			:requestMethodOptions="sys_oper_log_type"
			:deptNameOptions="deptNameOptions"
			@sysOperLogList="getTableData"
		></apiV1SystemSysOperLogDetail>
	</q-container>
</template>

<script setup lang="ts" name="tableDemo5">
	import { reactive, ref, getCurrentInstance, toRaw, defineAsyncComponent } from 'vue';
	import { listSysOperLog } from '/@/api/system/monitor/operLog';
	import { getCardMode } from '/@/utils/common';
	import { TableOperLogsColumn, TableOperLogsModel } from '/@/types/model';
	import logo from '/@/assets/logo-mini.svg';
	import { ItemOptions } from '/@/api/items';

	const apiV1SystemSysOperLogDetail = defineAsyncComponent(() => import('/@/views/system/monitor/operLog/component/detail.vue'));

	const { proxy } = <any>getCurrentInstance();
	const tableRef = ref();
	const detailRef = ref();

	// 字典选项数据
	const { sys_oper_log_type } = proxy.useDict('sys_oper_log_type');
	// deptNameOptions关联表数据
	const deptNameOptions = ref<Array<ItemOptions>>([]);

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

	// 过滤条件定义
	const search = ref(
			[
				{ label: '系统模块', prop: 'title', placeholder: '请输入模块名称', required: false, type: 'input' },
				{
					label: '请求方式',
					prop: 'requestMethod',
					placeholder: '请选择',
					required: false,
					type: 'select',
					options: sys_oper_log_type,
				},
				{ label: '操作人员', prop: 'operName', placeholder: '请输入操作人员', required: false, type: 'input' },
				{ label: '操作时间', prop: 'dateRange', placeholder: '请输入操作时间', required: false, type: 'daterange', format:'YYYY-MM-DD'},
			]
	);

	// 搜索/重置点击时表单回调
	const onSearch = (data: EmptyObjectType) => {
		state.param = Object.assign({}, state.param, { ...data });
		tableRef.value?.pageReset();
	};

	// 获取列表数据
	const getTableData = () => {
		listSysOperLog(state.param).then((res: any) => {
			let list = res.data.list ?? [];
			state.tableData = list ?? [];
			state.total = res.data.total;
		});
	};
	// 分页改变时回调
	const onTablePageChange = (page: TablePageType) => {
		state.param.pageNum = page.pageNum;
		state.param.pageSize = page.pageSize;
		getTableData();
	};

	const handleView = (row: TableOperLogsColumn) => {
		detailRef.value.openDialog(toRaw(row));
	};

</script>

<style scoped lang="scss">
	.table-box {
		:deep(.el-table td,.el-table th.is-leaf) {
			border-bottom: 1px dashed var(--el-border-color);
		}

		&-item {
			display: flex;
			height: 100px;
			padding: 5px;
			&-icon {
				width: 100px;
				height: 100%;
				padding: 0 15px;
				opacity: 0.6;
			}
			&-content {
				width: calc(100% - 100px);
				&-desc {
					color: var(--el-text-color-primary);
				}
				&-text {
					display: flex;
					align-items: center;
					height: 50px;
					font-weight: 500;
					span {
						padding-left: 15px;
					}
				}
				&-desc-ex {
					color: var(--el-text-color-secondary);
				}
			}
		}
	}
</style>

