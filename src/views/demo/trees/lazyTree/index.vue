<template>
	<q-container :cardMode="getCardMode()" class="back-container">
		<q-search :search="search" @search="onSearch" />

		<q-table :data="state.tableData" row-key="id" :isSelection="false" :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" lazy :load="loadData">
			<el-table-column prop="title" label="菜单名称" width="160" fixed show-overflow-tooltip />
			<el-table-column label="类型" show-overflow-tooltip width="80">
				<template #default="scope">
					<el-tag :type="scope.row.menuType === 0 ? 'danger' : scope.row.menuType === 1 ? 'success' : 'warning'" size="small">
						{{ scope.row.menuType === 0 ? '目录' : scope.row.menuType === 1 ? '菜单' : '按钮' }}
					</el-tag>
				</template>
			</el-table-column>
			<el-table-column prop="path" label="路由路径" show-overflow-tooltip></el-table-column>
			<el-table-column label="组件路径" show-overflow-tooltip>
				<template #default="scope">
					<span>{{ scope.row.component }}</span>
				</template>
			</el-table-column>
			<el-table-column label="api接口" show-overflow-tooltip>
				<template #default="scope">
					<span>{{ scope.row.name }}</span>
				</template>
			</el-table-column>

			<template #empty>
				<el-empty description="暂无数据" />
			</template>
		</q-table>
	</q-container>
</template>

<script setup lang="ts" name="lazyTree">
	import { ref, reactive, onBeforeMount, getCurrentInstance, unref } from 'vue';
	import { getMenuList } from '/@/api/system/menu';
	import { getCardMode } from '/@/utils/common';

	const state = reactive({
		params: {
			title: '',
			component: '',
			pid: '0'
		},
		tableData: [],
	});
	const { proxy } = getCurrentInstance() as any;
	const { sys_show_hide } = proxy.useDict('sys_show_hide');

	const search = ref(
			[
				{ label: '菜单名称', prop: 'title', placeholder: '请输入菜单名称', required: false, type: 'input' },
				{ label: '组件路径', prop: 'component', placeholder: '请输入组件路径', required: false, type: 'input' },
			]
	);

	// 搜索点击时表单回调
	const onSearch = (data: any) => {
		state.params = Object.assign({}, state.params, { ...data });
		menuList();
	};

	onBeforeMount(() => {
		menuList();
	});

	const loadData = (row: any, treeNode: unknown, resolve:(data: any) => void) => {
		setTimeout(() => {
			getMenuList({pid: row.id}).then((res) => {
				let response = res.data.rules ?? [];
				resolve(response);
			});
		}, 1000)
	};

	const menuList = () => {
		getMenuList(state.params).then((res) => {
			state.tableData = proxy.handleTree(res.data.rules ?? [], 'id', 'pid');

			state.tableData.forEach((item : any) => {
				item.hasChildren = true
			})
		});
	};
</script>

<style scoped lang="scss">
	.back-container {
		:deep(.el-card__body) {
			padding-bottom: 0 !important;
		}
	}
</style>

