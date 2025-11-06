<template>
	<q-container :cardMode="getCardMode()" >
		<div style="padding-top: 15px">
			<q-search :search="tableDict.tableDictManager.search" @search="onSearch" />
			<q-table
					ref="tableRef"
					:recordCount="state.total"
					:data="state.tableFilter"
					:isSerialNo="false"
					:footerVisible="false"
					:isSelection="false"
					row-key="dictName"
			>
				<el-table-column type="expand">
					<template #default="{row}">
						<div style="padding: 0 15px">
							<h4 style="padding-bottom: 5px">列信息</h4>
							<q-table
									ref="tableColRef"
									:data="row.columns"
									:isSerialNo="false"
									:footerVisible="false"
									:isSelection="false"
									border
									size="small"
									row-key="key"
							>
								<el-table-column label="字段" prop="key" width="150px" />
								<el-table-column label="标题" prop="title" width="300px" show-overflow-tooltip/>
								<el-table-column label="列宽" prop="width" width="120px" >
									<template #default="{row}">
										{{ Number(row.width) ? row.width : 'auto' }}
									</template>
								</el-table-column>
								<el-table-column label="排序" prop="sortable" width="100px" align="center">
									<template #default="{row}">
										<el-tag type="success" v-if="row.sortable">是</el-tag>
										<el-tag type="info" v-else>否</el-tag>
									</template>
								</el-table-column>
								<el-table-column label="固定" prop="fixed" width="100px" align="center" >
									<template #default="{row}">
										<el-tag type="success" v-if="row.fixed">是</el-tag>
										<el-tag type="info" v-else>否</el-tag>
									</template>
								</el-table-column>
								<el-table-column label="显示" prop="show" width="100px" align="center">
									<template #default="{row}">
										<el-tag type="success" v-if="row.show">是</el-tag>
										<el-tag type="info" v-else>否</el-tag>
									</template>
								</el-table-column>
							</q-table>
						</div>
					</template>
				</el-table-column>
				<el-table-column label="字典名称" prop="dictName" width="150px" />
				<el-table-column label="表格ID" prop="tableName" width="150px" />
				<el-table-column label="表格名称" prop="title" width="150px" show-overflow-tooltip/>
			</q-table>
		</div>
	</q-container>
</template>

<script setup lang="ts" name="lazyTree">
	import { getCurrentInstance, onMounted, reactive } from 'vue';
	import { tableDict } from '/@/config/dicts/table';
	import { getCardMode } from '/@/utils/common';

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

	const onSearch = (data: any) => {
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
			item['columns'] = tableDict[keys]['columns'];
			state.tableData.push(item);
		}
		state.tableFilter = state.tableData;
	};

	onMounted(() => {
		doUpdate();
	});

</script>

<style scoped lang="scss">
</style>
