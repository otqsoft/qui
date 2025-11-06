<template>
    <q-container-size :offset="getOffset()">
        <el-container class="back-container">
            <el-aside width="300px">
                <el-container>
                    <el-header>
                        <el-input placeholder="输入关键字进行过滤" v-model="filterNode" clearable></el-input>
                        <el-button icon="ele-Plus" size="default" style="height: 30px; width: 30px" class="ml10" @click="addNode"></el-button>
                    </el-header>
                    <el-main class="nopadding">
                        <el-scrollbar>
                            <el-tree
                                ref="treeRef"
                                class="folder-tree"
                                :data="treeData"
                                :props="dictProps"
                                :expand-on-click-node="false"
                                :highlight-current="true"
                                :filter-node-method="doFilterNode"
                                node-key="id"
                                default-expand-all
                                @node-click="nodeClick"
                            >
                                <template #default="{node, data}">
                                    <span class="custom-tree-node">
                                        <el-text class="label" truncated>{{ node.label }}</el-text>
                                        <span class="code">{{ data.code }}</span>
                                        <span class="do">
                                            <el-button-group>
                                                <el-button icon="ele-EditPen" size="small" @click.stop="editNode(data)"></el-button>
                                                <el-popconfirm
                                                        width="auto"
                                                        confirm-button-text="确认"
                                                        cancel-button-text="取消"
                                                        :title="'确认要删除字典【'+$t(data.name)+'】吗?'"
                                                        @confirm="delNode(node, data)"
                                                >
                                                    <template #reference>
                                                      <el-button icon="ele-Delete" size="small"></el-button>
                                                    </template>
                                                  </el-popconfirm>
                                            </el-button-group>
                                        </span>
                                    </span>
                                </template>
                            </el-tree>
                        </el-scrollbar>
                    </el-main>
                </el-container>
            </el-aside>

            <el-container>
                <el-header class="back-container-header">
                    <div>
                        <el-button icon="ele-Plus" size="default" type="success" class="ml10" @click="addDict">
                            新增
                        </el-button>
                        <el-button icon="ele-Delete" size="default" type="danger" class="ml10" @click="batchDelDict">
                            删除
                        </el-button>
                    </div>
                    <el-input v-model="filterDict" placeholder="请输入查询条件" clearable style="width:200px"></el-input>
                </el-header>
                <el-main>
                    <q-table
                            ref="tableRef"
                            class="back-container-table"
                            :data="tables"
                            :recordCount="total"
                            :isSelection="true"
                    >
                        <el-table-column label="" width="60">
                            <template #default>
                                <svg class="move" style="cursor: move;" viewBox="64 64 896 896" focusable="false" data-icon="holder" width="1em" height="1em" fill="currentColor" aria-hidden="true">
                                    <path d="M300 276.5a56 56 0 1056-97 56 56 0 00-56 97zm0 284a56 56 0 1056-97 56 56 0 00-56 97zM640 228a56 56 0 10112 0 56 56 0 00-112 0zm0 284a56 56 0 10112 0 56 56 0 00-112 0zM300 844.5a56 56 0 1056-97 56 56 0 00-56 97zM640 796a56 56 0 10112 0 56 56 0 00-112 0z"></path>
                                </svg>
                            </template>
                        </el-table-column>
                        <el-table-column label="名称" prop="name" width="150"></el-table-column>
                        <el-table-column label="键值" prop="key" width="150"></el-table-column>
                        <el-table-column label="是否启用" prop="enabled" width="100">
                            <template #default="scope">
                                <el-tag type="success" v-if="scope.row.enabled === '1'">启用</el-tag>
                                <el-tag type="info" v-else>禁用</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column label="备注" prop="memo" width="300"></el-table-column>
                        <el-table-column label="操作" fixed="right" align="center" width="150">
                            <template #default="scope">
                                    <el-button text type="primary" size="small" @click="editDict(scope.row, scope.$index)">编辑</el-button>
                                    <el-divider direction="vertical" />
                                    <el-popconfirm width="auto" :title="'确认要删除字典【'+$t(scope.row.name)+'】吗?'" @confirm="delDict(scope.row, scope.$index)">
                                        <template #reference>
                                            <el-button text type="danger" size="small">删除</el-button>
                                        </template>
                                    </el-popconfirm>
                            </template>
                        </el-table-column>
                    </q-table>
                </el-main>
            </el-container>
        </el-container>

        <EditNode v-if="dialog.nodeDlg" ref="nodeDlgRef" @success="handleNodeSuccess" @close="dialog.nodeDlg = false"></EditNode>
        <EidtDict v-if="dialog.dictDlg" ref="dictDlgRef" @success="handleDictSuccess" @close="dialog.dictDlg = false"></EidtDict>
    </q-container-size>
</template>

<script>
	import { dataDict } from '/@/config/dicts/data';
    import { useThemeConfig } from '/@/stores/themeConfig';
    import { storeToRefs } from 'pinia';
    import Sortable from 'sortablejs';
    import EditNode from './editNode.vue';
    import EidtDict from './editDict.vue';
    import { ElMessage, ElMessageBox } from 'element-plus';

    const storesThemeConfig = useThemeConfig();
    const { themeConfig } = storeToRefs(storesThemeConfig);

	export default {
        name: 'designer-dicts',
        components: {
            EditNode,
            EidtDict
        },
		data() {
            return {
                total: 0,
                loading: false,
                tableData: [],
                dictProps: {
                    label: 'name'
                },
                treeData: [],
                filterNode: '',
                filterDict: '',
                dialog: {
                    nodeDlg: false,
                    dictDlg: false,
                }
            }
        },
        watch: {
            filterNode(val){
                this.$refs.treeRef.filter(val);
            }
        },
        mounted() {
        	this.loadNode();
            this.rowDrop();
        },
        computed: {
            tables() {
                const search = this.filterDict.toLocaleLowerCase();
                if (search) {
                    return this.tableData.filter((data) => {
                        let fields = ["key", "name", "memo"];

                        // return Object.keys(data).some((key) => {
                        return fields.some((key) => {
                            return String(data[key]).toLocaleLowerCase().indexOf(search) > -1;
                        });
                    });
                }
                return this.tableData;
            },
        },
        methods: {
            getOffset() {
                if (themeConfig.value.layout === 'columns')
                    return 140
                else
                    return 300;
            },
            //节点过滤
            doFilterNode(value, data){
                if (!value) return true;
                var targetText = String(data.name + data.code).toLocaleLowerCase();
                return targetText.indexOf(value.toLocaleLowerCase()) !== -1;
            },
            //行拖拽
            rowDrop(){
                const _this = this;
                const tbody = this.$refs.tableRef.$el.querySelector('.el-table__body-wrapper tbody');
                Sortable.create(tbody, {
                    handle: ".move",
                    animation: 300,
                    ghostClass: "ghost",
                    onEnd({ newIndex, oldIndex }) {
                        const tableData = _this.tableData;
                        const currRow = tableData.splice(oldIndex, 1)[0];
                        tableData.splice(newIndex, 0, currRow);
                    }
                })
            },
            //加载树
            async loadNode(){
                var res = await dataDict.dictKind;
                this.treeData = res;
            },
            //树增加
            addNode(){
                this.dialog.nodeDlg = true;
                this.$nextTick(() => {
                    this.$refs.nodeDlgRef.open()
                })
            },
            //编辑树
            editNode(data){
                this.dialog.nodeDlg = true;
                this.$nextTick(() => {
                    var editNode = this.$refs.treeRef.getNode(data.id);
                    var editNodeParentId =  editNode.level==1?undefined:editNode.parent.data.id;
                    data.parentId = editNodeParentId;
                    this.$refs.nodeDlgRef.open('edit').setData(data);
                })
            },
            //树点击事件
            nodeClick(data){
                this.tableData = dataDict.dictItems.filter((item) => {
                    return item.id === data.id;
                });
            },
            //删除树
            delNode(node, data){
                var dicCurrentKey = this.$refs.treeRef.getCurrentKey();
                this.$refs.treeRef.remove(data.id);
                if(dicCurrentKey == data.id){
                    var firstNode = this.treeData[0];
                    if(firstNode){
                    	this.nodeClick({id: firstNode.id})
                    }else{
                        this.nodeClick({id: ''})
                    }
                }
                ElMessage.success('数据已更新');
            },
            //添加明细
            addDict(){
                this.dialog.dictDlg = true;
                this.$nextTick(() => {
                    var dicCurrentKey = this.$refs.treeRef.getCurrentKey();
                    const data = {
                        id: dicCurrentKey,
                        enabled: "1"
                    }
                    this.$refs.dictDlgRef.open().setData(data);
                })
            },
            //编辑明细
            editDict(row){
                this.dialog.dictDlg = true;
                this.$nextTick(() => {
                    this.$refs.dictDlgRef.open('edit').setData(row);
                })
            },
            //删除明细
            async delDict(row, index){
                this.tableData.splice(index, 1);
                ElMessage.success('数据已更新');
            },
			//批量删除明细
            async batchDelDict(){
                var ids = this.$refs.tableRef.getSelectlist('key');
                if (ids.length === 0) {
                    ElMessage.error('请选择要删除的数据。');
                    return;
                };

                ElMessageBox.confirm('确认要删除所选数据？', '提示', {
                    confirmButtonText: '确认',
                    cancelButtonText: '取消',
                    type: 'warning',
                })
                    .then(() => {
                    	this.tableData = this.tableData.filter(item => !ids.includes(item.key));
                        ElMessage.success('删除成功');
                    })
                    .catch(() => {});
            },
            handleNodeSuccess(data, mode){
                if(mode == 'add'){
                    data.id = new Date().getTime();
                    this.nodeClick(data);

                    this.$refs.treeRef.append(data, data.parentId);
                    this.$refs.treeRef.setCurrentKey(data.id);
                }else if(mode == 'edit'){
                    var editNode = this.$refs.treeRef.getNode(data.id);
                    //判断是否移动
                    var editNodeParentId =  editNode.level==1?undefined:editNode.parent.data.id
                    if(editNodeParentId != data.parentId){
                        var obj = editNode.data;
                        this.$refs.treeRef.remove(data.id);
                        this.$refs.treeRef.append(obj, data.parentId);
                    }
                    Object.assign(editNode.data, data);
                };

                ElMessage.success('数据已更新');
            },
            handleDictSuccess(data, mode){
            	//先根据data.id调到相应的树节点，再添加数据
                this.$refs.treeRef.setCurrentKey(data.id);
                this.nodeClick(data);

                if(mode == 'add'){
                    this.tableData.push(data);
                }else if(mode == 'edit'){
                    this.tableData.filter(item => item.key===data.key ).forEach(item => {
                        Object.assign(item, data);
                    })
                };

                ElMessage.success('数据已更新');
            },
        },
    }
</script>

<style scoped lang="scss">
    .back-container{
        padding: 0 !important;
        .el-main {
            padding: 0 0 15px 0;
        }
        &-table {
            height: 100%;
        }
        /*border-bottom: 1px solid var(--next-border-color-light);*/
    }
    .custom-tree-node {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: space-between;
        font-size: 12px;
        padding-right: 10px;
        height: 100%;
    }
    .custom-tree-node .label {
        max-width: 150px;
    }
    .custom-tree-node .code {
        font-size: 12px;
        color: var(--el-text-color-disabled);
    }
    .custom-tree-node .do {
        display: none;
    }
    .custom-tree-node:hover .code {
        display: none;
    }
    .custom-tree-node:hover .do {
        display: inline-block;
    }
</style>