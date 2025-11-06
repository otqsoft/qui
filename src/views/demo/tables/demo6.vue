<template>
	<q-container :cardMode="getCardMode()">
		<q-search :search="search" @search="onSearch" />

		<q-table ref="tableRef"
				 row-key="configId"
				 :data="state.tableData"
				 :recordCount="state.total"
				 @pageChange="onTablePageChange"
		>
			<el-table-column label="参数主键" width="100" prop="configId" />
			<el-table-column label="参数名称" width="200" prop="configName" show-overflow-tooltip >
				<template #default="scope">
					<el-input v-if="scope.row.edited" v-model="scope.row.configName" placeholder="请输入参数名称"></el-input>
					<span v-else> {{ scope.row.configName }}</span>
				</template>
			</el-table-column>
			<el-table-column label="参数键名" width="200" prop="configKey" show-overflow-tooltip >
				<template #default="scope">
					<el-input v-if="scope.row.edited" v-model="scope.row.configKey" placeholder="请输入参数键名"></el-input>
					<span v-else>{{ scope.row.configKey }}</span>
				</template>
			</el-table-column>
			<el-table-column label="系统内置" align="center" width="100" prop="configType" >
				<template #default="scope">
					<el-switch v-if="scope.row.edited" v-model="scope.row.configType" :active-value="1" :inactive-value="0" inline-prompt active-text="是" inactive-text="否"></el-switch>
					<el-tag type="success" v-if="scope.row.configType === 1 && !scope.row.edited">是</el-tag>
					<el-tag type="info" v-if="scope.row.configType === 0 && !scope.row.edited">否</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="创建时间" align="center" prop="createdAt" width="180" >
				<template #default="scope">
					<el-date-picker
							v-if="scope.row.edited"
							v-model="scope.row.createdAt"
							type="date"
							placeholder="请选择创建时间"
							value-format="YYYY-MM-DD"
							style="width: 150px"
					/>
					<span v-else>{{ scope.row.createdAt }}</span>
				</template>
			</el-table-column>
			<el-table-column label="备注" width="300" prop="remark" show-overflow-tooltip >
				<template #default="scope">
					<el-input v-if="scope.row.edited" v-model="scope.row.remark" placeholder="请输入备注"></el-input>
					<span v-else>{{ scope.row.remark }}</span>
				</template>
			</el-table-column>
			<el-table-column label="操作" align="center" width="150" fixed="right">
				<template #default="scope">
					<el-button v-if="!scope.row.edited" size="small" text type="primary" @click="scope.row.edited = !scope.row.edited">修改</el-button>
					<el-button v-if="scope.row.edited" size="small" type="primary" @click="scope.row.edited = false">保存</el-button>
					<el-button v-if="scope.row.edited" size="small" @click="scope.row.edited = false">关闭</el-button>
				</template>
			</el-table-column>
		</q-table>
	</q-container>
</template>

<script setup lang="ts" name="demo-table6">
	import { reactive, onMounted, ref, getCurrentInstance, computed } from 'vue';
	import { getConfigList } from '/@/api/system/config';
	import { getCardMode } from '/@/utils/common';
	import { TableConfigModel } from '/@/types/model';

	const { proxy } = getCurrentInstance() as any;
	const tableRef = ref();
	const editDicRef = ref();
	const { sys_yes_no } = proxy.useDict('sys_yes_no');
	const state = reactive<TableConfigModel>({
		ids: [],
		total: 0,
		loading: false,
		tableData: [],
		param: {
			dateRange: [],
			pageNum: 1,
			pageSize: 10,
			configName: '',
			configKey: '',
			configType: '',
		},
	});

	const search = ref(
			[
				{ label: '参数名称', prop: 'configName', placeholder: '请输入参数名称', required: false, type: 'input' },
				{ label: '参数键名', prop: 'configKey', placeholder: '请输入参数键名', required: false, type: 'input' },
				{
					label: '系统内置',
					prop: 'configType',
					placeholder: '请选择',
					required: false,
					type: 'select',
					options: sys_yes_no,
				},
			]
	);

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
		getConfigList(state.param).then((res: any) => {
			state.tableData = res.data.list ?? [];
			// 增加编辑状态
			state.tableData.forEach((item:any) => item['edited'] = false);
			state.total = res.data.total;
		});
	};

	// 页面加载时
	onMounted(() => {
		// getTableData();
	});

</script>
