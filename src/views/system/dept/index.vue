<template>
	<q-container :cardMode="getCardMode()" class="back-container">
		<q-search :search="search" @search="onSearch" >
			<el-button icon="ele-Plus" size="default" type="success" class="ml10" @click="onOpenAddDept">
				新增部门
			</el-button>
		</q-search>

		<q-table
			row-key="deptId"
			default-expand-all
			:recordCount="state.total"
			:data="state.tableData"
			:isSelection="false"
			:tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
		>
			<el-table-column prop="deptName" label="部门名称" width="260" fixed show-overflow-tooltip> </el-table-column>
			<el-table-column prop="status" label="部门状态" show-overflow-tooltip>
				<template #default="scope">
					<el-tag type="success" v-if="scope.row.status === 1">启用</el-tag>
					<el-tag type="info" v-else>禁用</el-tag>
				</template>
			</el-table-column>
			<el-table-column prop="leader" label="负责人" show-overflow-tooltip></el-table-column>
			<el-table-column prop="phone" label="联系方式" show-overflow-tooltip></el-table-column>
			<el-table-column prop="email" label="邮箱" show-overflow-tooltip></el-table-column>
			<el-table-column prop="orderNum" label="排序" show-overflow-tooltip></el-table-column>
			<el-table-column prop="createdAt" label="创建时间" width="160" show-overflow-tooltip></el-table-column>
			<el-table-column label="操作" align="center" width="180" fixed="right">
				<template #default="scope">
					<el-button size="small" text type="primary" @click="onOpenAddDept(scope.row)">新增</el-button>
					<el-divider direction="vertical" />
					<el-button size="small" text type="primary" @click="onOpenEditDept(scope.row)">修改</el-button>
					<el-divider direction="vertical" />
					<el-button size="small" text type="danger" @click="onTabelRowDel(scope.row)">删除</el-button>
				</template>
			</el-table-column>
		</q-table>

		<EditDept ref="editDeptRef" @deptList="deptList" />
	</q-container>
</template>

<script setup lang="ts" name="systemDept">
	import { ref, reactive, onMounted, defineAsyncComponent, getCurrentInstance } from 'vue';
	import { ElMessageBox, ElMessage } from 'element-plus';
	import { deleteDept, getDeptList } from '/@/api/system/dept';
	import { getCardMode } from '/@/utils/common';
	import { TableDeptColumn, TableDeptModel } from '/@/types/model';

	// 引用组件
	const EditDept = defineAsyncComponent(() => import('/@/views/system/dept/component/editDept.vue'));

	const { proxy } = getCurrentInstance() as any;
	const editDeptRef = ref();
	const state = reactive({
		ids: [],
		total: 0,
		loading: false,
		tableData: [],
		param: {
			pageNum: 1,
			pageSize: 10,
			dateRange: [],
			deptName: '',
			status: '',
		},
	});

	const search = ref(
			[
				{ label: '部门名称', prop: 'deptName', placeholder: '请输入部门名称', required: false, type: 'input' },
				{
					label: '状态',
					prop: 'status',
					placeholder: '请选择',
					required: false,
					type: 'select',
					options: [
						{ label:'启用', value:'1' },
						{ label:'禁用', value:'0' },
					],
				},
			]
	);

	// 搜索点击时表单回调
	const onSearch = (data: any) => {
		state.param = Object.assign({}, state.param, { ...data });
		deptList();
	};

	const deptList = () => {
		getDeptList(state.param).then((res: any) => {
			state.tableData = proxy.handleTree(res.data.deptList ?? [], 'deptId', 'parentId');
			state.total = res.data.deptList.length;
		});
	};
	// 打开新增菜单弹窗
	const onOpenAddDept = (row?: TableDeptColumn) => {
		editDeptRef.value.openDialog(row?.deptId);
	};
	// 打开编辑菜单弹窗
	const onOpenEditDept = (row: TableDeptColumn) => {
		editDeptRef.value.openDialog(row);
	};
	// 删除当前行
	const onTabelRowDel = (row: TableDeptColumn) => {
		ElMessageBox.confirm(`确认要删除部门【${row.deptName}】吗?`, '提示', {
			confirmButtonText: '删除',
			cancelButtonText: '取消',
			type: 'warning',
		})
			.then(() => {
				deleteDept(row.deptId).then(() => {
					ElMessage.success('删除成功');
					deptList();
				});
			})
			.catch(() => {});
	};
	// 页面加载时
	onMounted(() => {
		deptList();
	});
</script>

<style scoped lang="scss">
	.back-container {
		:deep(.el-card__body) {
			padding-bottom: 0 !important;
		}
	}
</style>