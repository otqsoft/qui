<template>
	<q-container :cardMode="getCardMode()">
		<q-search :search="search" @search="onSearch" >
			<el-button icon="ele-Plus" size="default" type="success" class="ml10" @click="handleAdd">
				新增模板
			</el-button>
		</q-search>

		<q-table
				ref="tableRef"
				row-key="operId"
				:data="state.tableData"
				:recordCount="state.total"
				:isSelection="false"
				@pageChange="onTablePageChange"
		>
			<el-table-column label="模板编号" prop="id" width="100px" />
			<el-table-column label="模板名称" prop="name" width="200px" />
			<el-table-column label="模板类型" prop="kind" width="120px" />
			<el-table-column label="创建者" prop="creater" width="120px" />
			<el-table-column label="创建时间" prop="time" min-width="180px"/>
			<el-table-column label="备注" prop="memo"/>
			<el-table-column label="操作" align="center" width="200px" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" :icon="Search" text @click="handleView(scope.row)" >预览</el-button>
					<el-divider direction="vertical" />
					<el-button size="small" type="danger" :icon="EditPen" text @click="handleDesign(scope.row)" >设计</el-button>
				</template>
			</el-table-column>
		</q-table>
	</q-container>
</template>

<script setup lang="ts" name="report-preview">
	import { reactive, onMounted, ref, getCurrentInstance, toRaw } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { EditPen, Search } from '@element-plus/icons-vue'

	const { proxy } = <any>getCurrentInstance();
	const loading = ref(false);
	const tableRef = ref();

	const state = reactive({
		total: 0,
		loading: false,
		tableData: [],
		param: {
			pageNum: 1,
			pageSize: 10,
		},
	});

	const search = ref(
			[
				{ label: '模板编号', prop: 'id', placeholder: '请输入模板编号', required: false, type: 'input' },
			]
	);

	// 搜索点击时表单回调
	const onSearch = (data: any) => {
		state.param = Object.assign({}, state.param, { ...data });
		tableRef.value?.pageReset();
	};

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

	};

	const handleAdd = () => {

	};

	const handleView = (row: any) => {

	};

	const handleDesign = (row: any) => {

	};

</script>

<style scoped lang="scss">
	
</style>
