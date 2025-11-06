<template>
	<q-container :cardMode="getCardMode()">
		<q-search :search="search" @search="onSearch" >
			<el-button icon="ele-Plus" size="default" type="success" class="ml10" @click="onOpenAddPost">
				新增岗位
			</el-button>
			<el-button icon="ele-Delete" size="default" type="danger" class="ml10" @click="onRowDel(null)">
				删除岗位
			</el-button>
		</q-search>

		<q-table ref="tableRef"
				 row-key="postCode"
				 :data="state.tableData"
				 :recordCount="state.total"
				 :isSerialNo="true"
				 @pageChange="onTablePageChange"
		>
			<el-table-column prop="postCode" label="岗位编码" show-overflow-tooltip></el-table-column>
			<el-table-column prop="postName" label="岗位名称" show-overflow-tooltip></el-table-column>
			<el-table-column prop="postSort" label="排序" show-overflow-tooltip></el-table-column>
			<el-table-column prop="status" label="岗位状态" show-overflow-tooltip>
				<template #default="scope">
					<el-tag type="success" v-if="scope.row.status === 1">启用</el-tag>
					<el-tag type="info" v-else>禁用</el-tag>
				</template>
			</el-table-column>
			<el-table-column prop="remark" label="岗位描述" show-overflow-tooltip></el-table-column>
			<el-table-column prop="createdAt" label="创建时间" width="180" show-overflow-tooltip></el-table-column>
			<el-table-column label="操作" align="center" width="150" fixed="right">
				<template #default="scope">
					<el-button size="small" text type="primary" @click="onOpenEditPost(scope.row)">修改</el-button>
					<el-divider direction="vertical" />
					<el-button size="small" text type="danger" @click="onRowDel(scope.row)">删除</el-button>
				</template>
			</el-table-column>
		</q-table>

		<EditPost ref="editPostRef" @getPostList="getTableData" />
	</q-container>
</template>

<script setup lang="ts" name="apiV1SystemPostList">
	import { reactive, onMounted, ref, defineAsyncComponent, toRaw } from 'vue';
	import { ElMessageBox, ElMessage } from 'element-plus';
	import { deletePost, getPostList } from '/@/api/system/post';
	import { getCardMode } from '/@/utils/common';
	import { TablePostColumn, TablePostModel } from '/@/types/model';

	// 引用组件
	const EditPost = defineAsyncComponent(() => import('/@/views/system/post/component/editPost.vue'));

	const tableRef = ref();
	const editPostRef = ref();
	const state = reactive<TablePostModel>({
		ids: [],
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

	const search = ref(
			[
				{ label: '岗位名称', prop: 'postName', placeholder: '请输入岗位名称', required: false, type: 'input' },
				{ label: '岗位编码', prop: 'postCode', placeholder: '请输入岗位编码', required: false, type: 'input' },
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
		state.loading = false;
		getPostList(state.param).then((res) => {
			state.tableData = res.data.postList ?? [];
			state.total = res.data.total;
		});

		setTimeout(() => {
			state.loading = false;
		}, 1000);
	};
	// 打开新增岗位弹窗
	const onOpenAddPost = () => {
		editPostRef.value.openDialog();
	};
	// 打开修改岗位弹窗
	const onOpenEditPost = (row: Object) => {
		editPostRef.value.openDialog(toRaw(row));
	};
	// 删除岗位
	const onRowDel = (row: any) => {
		let msg = '确认要删除所选岗位？';
		let ids: number[] = [];
		if (row) {
			msg = `确认要删除岗位【${row.postName}】吗?`;
			ids = [row.postId];
		} else {
			ids = tableRef.value.getSelectlist('postId');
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
				deletePost(ids).then(() => {
					ElMessage.success('删除成功');
					getTableData();
				});
			})
			.catch(() => {});
	};
	// 页面加载时
	onMounted(() => {
		getTableData();
	});

</script>

<style scoped lang="scss">
	.system-post-container {
		:deep(.el-card__body) {
			display: flex;
			flex-direction: column;
			flex: 1;
			overflow: auto;
			.el-table {
				flex: 1;
			}
		}
	}
</style>