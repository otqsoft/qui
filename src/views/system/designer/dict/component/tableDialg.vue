<template>
    <div class="table-dict-dlg">
        <el-drawer v-model="state.visible" destroy-on-close size="1000px" direction="rtl" :before-close="handleClose" @opened="open">
            <template #header>
                <h2>表格字典</h2>
            </template>
            <el-container v-loading="state.loading">

                <el-main>
                    <el-form ref="dialogForm" :model="state.form" :rules="state.rules" label-width="100px" label-position="top" >
                        <div class="table-dict-dlg-sub-title">基础信息</div>
                        <el-row :gutter="20" style="padding: 5px 15px">
                            <el-col :span="6">
                                <el-form-item label="字典名称" prop="dict">
                                    <el-input v-model="state.form.dict" placeholder="请输入字典名称"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="表格ID" prop="code">
                                    <el-input v-model="state.form.code" placeholder="请输入表格ID"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="表格名称" prop="name">
                                    <el-input v-model="state.form.name" placeholder="请输入中文描述"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="数据主键" prop="key">
                                    <el-input v-model="state.form.key" placeholder="请输入数据主键"></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>

                        <div class="table-dict-dlg-sub-title">列信息</div>
                        <el-form-item prop="column">
                            <q-form-table size="small" ref="tableRef" v-model="state.columns" :addTemplate="state.addTemplate" drag-sort placeholder="暂无数据">
                                <el-table-column prop="key" label="字段" width="130">
                                    <template #default="scope">
                                        <el-input v-model="scope.row.key" clearable placeholder="请输入列字段"></el-input>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="title" label="列标题" width="160">
                                    <template #default="scope">
                                        <el-input v-model="scope.row.title" clearable placeholder="请输入列标题"></el-input>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="width" label="列宽" width="65">
                                    <template #default="scope">
                                        <el-input v-model="scope.row.width" :min="1" :max="999" controls-position="right" placeholder="auto" ></el-input>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="sortable" label="排序" width="60">
                                    <template #default="scope">
                                        <el-switch v-model="scope.row.sortable"></el-switch>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="showOverflowTooltip" label="内容..." width="60">
                                    <template #default="scope">
                                        <el-switch v-model="scope.row.showOverflowTooltip"></el-switch>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="show" label="显示" width="60">
                                    <template #default="scope">
                                        <el-switch v-model="scope.row.show"></el-switch>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="fixed" label="列固定" width="120">
                                    <template #default="scope">
                                        <el-select v-model="scope.row.fixed" placeholder="请选择">
                                            <el-option v-for="item in state.fixedOption" :key="item.value" :label="item.label" :value="item.value"></el-option>
                                        </el-select>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="align" label="对齐方式" width="120">
                                    <template #default="scope">
                                        <el-select v-model="scope.row.align" placeholder="请选择">
                                            <el-option v-for="item in state.alignOption" :key="item.value" :label="item.label" :value="item.value"></el-option>
                                        </el-select>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="filters" label="过滤条件" width="80" align="center">
                                    <template #default="scope">
                                        <el-button text size="small" type="primary" @click="setFilters(scope.row)">过滤项</el-button>
                                    </template>
                                </el-table-column>
                            </q-form-table>
                        </el-form-item>

                        <el-form-item prop="search" >
                            <el-tabs v-model="activePage" class="table-dict-dlg-tabs">
                                <el-tab-pane label="筛选条件" name="search">
                                    <SearchDict ref="searchRef" />
                                </el-tab-pane>

                                <el-tab-pane label="分类过滤" name="filter">
                                    <FilterDict ref="filterRef" />
                                </el-tab-pane>
                            </el-tabs>
                        </el-form-item>
                    </el-form>
                </el-main>
                <el-footer>
                    <el-button type="primary" @click="doSave">保存</el-button>
                    <el-button @click="doReset">取消</el-button>
                </el-footer>
            </el-container>

            <el-drawer title="过滤项配置" v-model="state.setFiltersVisible" :before-close="saveRowFilters" :size="500" destroy-on-close >
                <el-main style="padding:5px">
                    <q-form-table ref="filterTableRef" size="small" v-model="state.filters" :addTemplate="state.filtersAddTemplate" drag-sort placeholder="暂无数据">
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
                    </q-form-table>
                </el-main>
            </el-drawer>
        </el-drawer>
    </div>
</template>

<script setup lang="ts" name="tableDictDlg">
	import { reactive, ref, nextTick, getCurrentInstance, defineAsyncComponent } from 'vue';
	import { tableDict } from '/@/config/dicts/table';
    import { ElMessage, ElMessageBox } from 'element-plus';

    const SearchDict = defineAsyncComponent(() => import('./searchDict.vue'));
    const FilterDict = defineAsyncComponent(() => import('./filterDict.vue'));

    const emit = defineEmits(['save']);

	const activePage = ref('search');
	const { proxy } = <any>getCurrentInstance();
	const state = reactive({
        visible: false,
        loading: false,
        addTemplate: {
            key: '',
            title: '',
            width: '',
            sortable: false,
            fixed: false,
            show: true,
            filters: null,
            formatter: '',
            align: 'left',
            showOverflowTooltip: false,
        },
        filtersAddTemplate: {
            label: '',
            value: ''
        },
        fixedOption: [
            { label: '不固定',  value:  false },
            { label: '固定左侧', value: 'left' },
            { label: '固定右侧', value: 'right' },
        ],
        alignOption: [
            { label: '左对齐',  value: 'left' },
            { label: '右对齐',  value: 'right' },
            { label: '居中对齐', value: 'center' },
        ],
        columns: [] as any[],
		filters: [] as any[],
        form: { dict:'', name: '', code:'', key:'' },
        rules: {
            dict: [
                {required: true, message: '请输入字典名称' }
            ],
            code: [
                {required: true, message: '请输入表格ID' }
            ],
            name: [
                {required: true, message: '请输入表格名称' }
            ],
        },
        setFiltersVisible: false,
        currTable: {} as any,
        currRow: {} as any,
	});

	const open = () => {
        nextTick(() => {
            if(state.currTable){
                state.form.name = state.currTable['title'];
                state.form.code = state.currTable['tableName'];
                state.form.key = state.currTable['rowKey'];
                state.columns = state.currTable['columns'];
                proxy.$refs.searchRef.setData(state.currTable['search']);
                proxy.$refs.filterRef.setData(state.currTable['filter']);
            };
        });
    };

	const openDialog = (row?: any)=> {
        clear();
        state.visible = true;
        state.loading = true;

        if(row){
        	state.currTable = tableDict[row['dictName']];
            state.form.dict = row['dictName'];
        };
        setTimeout(()=>{
            state.loading = false;
        }, 500);
    };

	const closeDialog = () => {
	    state.visible = false;
    };

	const clear = () => {
        state.columns = [];
        state.form.dict = '';
        state.form.name = '';
        state.form.code = '';
        state.form.key = '';
        state.currTable = null;
        state.currRow = null;
        activePage.value = 'search';
    };

	const handleClose = () => {
        ElMessageBox.confirm('确认要放弃保存吗?', '提示', {
            confirmButtonText: '保存',
            cancelButtonText: '不保存',
            type: 'warning',
        })
            .then(() => {
                doSave();
            })
            .catch(() => {
            	doReset();
                state.visible = false;
            });
    };

	const saveRowFilters = () => {
        state.currRow['filters'] = state.filters;
        state.setFiltersVisible = false;
    };

	const setFilters = (row: any) => {
		state.currRow= row;
        state.filters = row['filters']??[];
        state.setFiltersVisible = true;
    };

	const checkIf = () => {
		return true;
    }

	const doSave = () => {
        proxy.$refs.dialogForm.validate(async (valid: any) => {
            if (valid && checkIf()) {
                //保存数据
				state.currTable['dictName'] = state.form.dict;
                state.currTable['title'] = state.form.name;
                state.currTable['tableName'] = state.form.code;
                state.currTable['rowKey'] = state.form.key;

                emit('save', state.currTable);

                state.visible = false;
            }
        })
    }

    const doReset = () => {
        state.visible = false;
    };

    defineExpose({
			openDialog,
			closeDialog,
    });

</script>

<style scoped lang="scss">
    .table-dict-dlg {
        &-sub-title {
            height: 32px;
            padding-left: 15px;
            display: flex;
            align-items: center;
            font-size: 16px;
            font-width: bold;
            color: var(--el-color-primary);
        }
        &-tabs {
            width: 100%;
        }
        .el-form {
            padding: 5px;
            width: 100%;
        }
        .el-main {
            padding: 1px;
        }
    }
</style>
