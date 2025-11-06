<template>
    <div style="padding-top: 5px">
        <q-form-table ref="searchTableRef" size="small" v-model="state.searchs" :addTemplate="state.addTemplate" drag-sort placeholder="暂无数据">
            <el-table-column prop="prop" label="字段" width="130">
                <template #default="scope">
                    <el-input v-model="scope.row.prop" placeholder="请输入字段名称"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="label" label="标签" width="160">
                <template #default="scope">
                    <el-input v-model="scope.row.label" placeholder="请输入标签名称"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="placeholder" label="占位文本" width="160">
                <template #default="scope">
                    <el-input v-model="scope.row.placeholder" placeholder="请输入占位文本"></el-input>
                </template>
            </el-table-column>
            <el-table-column prop="required" label="数据校验" width="80">
                <template #default="scope">
                    <el-switch v-model="scope.row.required"></el-switch>
                </template>
            </el-table-column>
            <el-table-column prop="change" label="回车查询" width="80">
                <template #default="scope">
                    <el-switch v-model="scope.row.change"></el-switch>
                </template>
            </el-table-column>
            <el-table-column prop="clear" label="清空重置" width="80">
                <template #default="scope">
                    <el-switch v-model="scope.row.clear"></el-switch>
                </template>
            </el-table-column>
            <el-table-column prop="type" label="条件类型" width="120">
                <template #default="scope">
                    <el-select v-model="scope.row.type" placeholder="请选择">
                        <el-option v-for="item in state.typeOption" :key="item.value" :label="item.label" :value="item.value"></el-option>
                    </el-select>
                </template>
            </el-table-column>
            <el-table-column prop="filters" label="列表项" width="80" align="center">
                <template #default="scope">
                    <el-button v-if="scope.row.type=='select'" text size="small" type="primary" @click="setOptions(scope.row)">列表项</el-button>
                </template>
            </el-table-column>
        </q-form-table>

        <el-drawer title="列表项配置" v-model="state.setOptionsVisible" :size="500" destroy-on-close >
            <el-main style="padding:5px">
                <q-form-table size="small" v-model="state.options" :addTemplate="state.optionsAddTemplate" drag-sort placeholder="暂无数据">
                    <el-table-column prop="label" label="名称">
                        <template #default="scope">
                            <el-input v-model="scope.row.text" placeholder="请输入名称"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column prop="value" label="值" width="150">
                        <template #default="scope">
                            <el-input v-model="scope.row.value" placeholder="请输入值"></el-input>
                        </template>
                    </el-table-column>
                </q-form-table>
            </el-main>
        </el-drawer>
    </div>
</template>

<script setup lang="ts" name="dict_designer_search">
	import { reactive } from 'vue';

	const state = reactive({
        addTemplate: {
            label: '',
            prop: '',
            placeholder: '',
            required: false,
            change: false,
            clear: true,
            type: 'input',
            options: null,
        },
        optionsAddTemplate: {
            label: '',
            value: ''
        },
        typeOption: [
            { label: '录入框',     value:  'input' },
            { label: '日期框',     value:  'date' },
            { label: '日期范围',    value:  'daterange' },
			{ label: '列表框',     value:  'select' },
        ],
        searchs: [] as any[],
        options: [] as any[],
        setOptionsVisible: false,
	});

	const setOptions = (row: any) => {
        state.options = row['options']??[];
        state.setOptionsVisible = true;
    };

	const setData = (data: any) => {
		state.searchs = data;
    }

    defineExpose({
        setData,
    });

</script>
