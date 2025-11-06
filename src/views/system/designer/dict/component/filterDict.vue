<template>
    <div style="padding-top: 5px">
        <q-form-table ref="filterTableRef" size="small" v-model="state.filters" :addTemplate="state.addTemplate" drag-sort placeholder="暂无数据">
            <el-table-column prop="prop" label="字段" width="130">
                <template #default="scope">
                    <el-input v-model="scope.row.prop" placeholder="请输入字段名称"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="title" label="标签" width="160">
                <template #default="scope">
                    <el-input v-model="scope.row.title" placeholder="请输入标签名称"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="childrens" label="分类项" align="center">
                <template #default="scope">
                    <el-button text size="small" type="primary" @click="setChildrens(scope.row)">分类项</el-button>
                </template>
            </el-table-column>
        </q-form-table>

        <el-drawer title="列表项配置" v-model="state.setFiltersVisible" :size="500" destroy-on-close >
            <el-main style="padding:5px">
                <q-form-table size="small" v-model="state.childrens" :addTemplate="state.optionsAddTemplate" drag-sort placeholder="暂无数据">
                    <el-table-column prop="label" label="名称">
                        <template #default="scope">
                            <el-input v-model="scope.row.label" placeholder="请输入名称"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column prop="value" label="值" width="150">
                        <template #default="scope">
                            <el-input v-model="scope.row.value" placeholder="请输入值"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column prop="active" label="默认" width="60">
                        <template #default="scope">
                            <el-switch v-model="scope.row.active"></el-switch>
                        </template>
                    </el-table-column>
                </q-form-table>
            </el-main>
        </el-drawer>
    </div>
</template>

<script setup lang="ts" name="dict_designer_filter">
	import { reactive } from 'vue';

	const state = reactive({
		addTemplate: {
			title: '',
			prop: '',
            childrens: null,
		},
		optionsAddTemplate: {
			label: '',
			value: '',
            active: false,
		},
		filters: [] as any[],
        childrens: [] as any[],
		setFiltersVisible: false,
	});

	const setChildrens = (row: any) => {
		state.childrens = row['children']??[];
		state.setFiltersVisible = true;
	};

	const setData = (data: any) => {
		state.filters = data;
	}

	defineExpose({
		setData,
	});

</script>
