<!--
 * @Descripttion: 自定义过滤器，支持保存常用过滤
 * @version: 1.0
 * @Author: OTQ
 * @Date: 2023-09-12
 * @LastEditors:
 * @LastEditTime:
-->

<template>
    <div class="back">
        <slot :filterLength="filterObjLength" :openFilter="openFilter">
            <el-badge :value="filterObjLength" type="danger" :hidden="filterObjLength<=0">
                <el-button icon="el-icon-filter" @click="openFilter"></el-button>
            </el-badge>
        </slot>

        <el-drawer title="过滤器" v-model="drawer" :size="650" append-to-body>
            <el-container v-loading="saveLoading">
                <el-main style="padding: 0">
                    <el-tabs class="root">
                        <el-tab-pane lazy>
                            <template #label>
                                <div class="tabs-label">过滤项</div>
                            </template>
                            <el-scrollbar>
                                <div class="back-main">
                                    <h2>设置过滤条件</h2>
                                    <div v-if="filterList.length<=0"  class="nodata">
                                        没有默认过滤条件，请点击增加过滤项
                                    </div>
                                    <table v-else>
                                        <colgroup>
                                            <col width="50">
                                            <col width="140">
                                            <col v-if="showOperator" width="120">
                                            <col>
                                            <col width="40">
                                        </colgroup>
                                        <tr v-for="(item,index) in filterList" :key="index">
                                            <td>
                                                <span>{{index+1}}</span>
                                            </td>
                                            <td>
                                                <PYSelect v-model="item.field" :options="fields" :filter="filterList" placeholder="过滤字段" filterable @change="fieldChange(item)">
                                                </PYSelect>
                                            </td>
                                            <td v-if="showOperator">
                                                <el-select v-model="item.operator" placeholder="运算符">
                                                    <el-option v-for="ope in item.field.operators || operator" :key="ope.value" :label="ope.label" :value="ope.value"></el-option>
                                                </el-select>
                                            </td>
                                            <td>
                                                <el-input v-if="!item.field.type" v-model="item.value" placeholder="请选择过滤字段" disabled></el-input>
                                                <!-- 输入框 -->
                                                <el-input v-if="item.field.type=='text'" v-model="item.value" :placeholder="item.field.placeholder||'请输入'"></el-input>
                                                <!-- 下拉框 -->
                                                <el-select v-if="item.field.type=='select'" v-model="item.value" :placeholder="item.field.placeholder||'请选择'" filterable :multiple="item.field.extend.multiple" :loading="item.selectLoading" @visible-change="visibleChange($event, item)" :remote="item.field.extend.remote" :remote-method="(query)=>{remoteMethod(query, item)}">
                                                    <el-option v-for="field in item.field.extend.data" :key="field.value" :label="field.label" :value="field.value"></el-option>
                                                </el-select>
                                                <!-- 日期 -->
                                                <el-date-picker v-if="item.field.type=='date'" v-model="item.value" type="date" value-format="YYYY-MM-DD" :placeholder="item.field.placeholder||'请选择日期'" style="width: 100%;"></el-date-picker>
                                                <!-- 日期范围 -->
                                                <el-date-picker v-if="item.field.type=='daterange'" v-model="item.value" type="daterange" value-format="YYYY-MM-DD"  start-placeholder="开始日期" end-placeholder="结束日期" style="width: 100%;"></el-date-picker>
                                                <!-- 日期时间 -->
                                                <el-date-picker v-if="item.field.type=='datetime'" v-model="item.value" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" :placeholder="item.field.placeholder||'请选择日期'" style="width: 100%;"></el-date-picker>
                                                <!-- 日期时间范围 -->
                                                <el-date-picker v-if="item.field.type=='datetimerange'" v-model="item.value" type="datetimerange" value-format="YYYY-MM-DD HH:mm:ss" start-placeholder="开始日期" end-placeholder="结束日期" style="width: 100%;"></el-date-picker>
                                                <!-- 自定义日期 -->
                                                <el-date-picker v-if="item.field.type=='customDate'" v-model="item.value" :type="item.field.extend.dateType||'date'" :value-format="item.field.extend.valueFormat" :placeholder="item.field.placeholder||'请选择'" start-placeholder="开始日期" end-placeholder="结束日期" style="width: 100%;"></el-date-picker>
                                                <!-- 开关 -->
                                                <el-switch v-if="item.field.type=='switch'" v-model="item.value" active-value="1" inactive-value="0"></el-switch>
                                                <!-- 标签 -->
                                                <el-select v-if="item.field.type=='tags'" v-model="item.value" multiple filterable allow-create default-first-option no-data-text="输入关键词后按回车确认" :placeholder="item.field.placeholder||'请输入'"></el-select>
                                            </td>
                                            <td>
                                                <el-icon class="del" @click="delFilter(index)"><el-icon-delete /></el-icon>
                                            </td>
                                        </tr>
                                    </table>
                                    <el-button type="primary" text icon="el-icon-plus" @click="addFilter">增加过滤项</el-button>
                                </div>
                            </el-scrollbar>
                        </el-tab-pane>
                        <el-tab-pane lazy>
                            <template #label>
                                <div class="tabs-label">常用</div>
                            </template>
                            <el-scrollbar>
                                <SaveView ref="saveRef" :data="Filter" :filterName="filterName" @selectFilter="selectFilter"></SaveView>
                            </el-scrollbar>
                        </el-tab-pane>
                    </el-tabs>
                </el-main>
                <el-footer>
                    <el-button type="primary" @click="doFilter" :disabled="filterList.length<=0">立即过滤</el-button>
                    <el-button type="primary" plain @click="doSave" :disabled="filterList.length<=0">另存为常用</el-button>
                    <el-button @click="doClear">清空过滤</el-button>
                </el-footer>
            </el-container>
        </el-drawer>
    </div>
</template>

<script lang="ts">
	import { toRefs, defineComponent, reactive, onMounted, computed, nextTick, ref } from 'vue';
    import { ElMessage, ElMessageBox } from 'element-plus';
	import PYSelect from './py-select.vue';
	import SaveView from './save.vue';

    const props = {
    	// 文件名或保存的过滤名称
        filterName: {
        	type: String,
            default: ''
        },
        // 是否显示运算符
        showOperator: {
        	type: Boolean,
            default: true
        },
        // 过滤条件结果的分隔符
        separator: {
        	type: String,
            default: '|'
        },
        // 要过滤条件字段列表
        options: {
        	type: Object,
            default: () => {}
        },
        // 保存时回调的方法，可将常用过滤保存到服务端或本地缓存
        saveFunc: { type:
          Function,
          default: null
        }
    };

	export default defineComponent({
		name: 'q-filter-view',
        components: { PYSelect, SaveView },
        props: props,
		setup(props, { emit }) {

            const state = reactive({
                drawer: false,
                fields: props.options,
                filterList: [] as any,
                Filter: [] as any,
                filterObjLength: 0,
                saveLoading: false,
                operator: [
                    {
                        label: '等于',
                        value: '=',
                    },
                    {
                        label: '不等于',
                        value: '!=',
                    },
                    {
                        label: '大于',
                        value: '>',
                    },
                    {
                        label: '大于等于',
                        value: '>=',
                    },
                    {
                        label: '小于',
                        value: '<',
                    },
                    {
                        label: '小于等于',
                        value: '<=',
                    },
                    {
                        label: '包含',
                        value: 'include',
                    },
                    {
                        label: '不包含',
                        value: 'notinclude',
                    }
                ],
            });

            const openFilter = () => {
            	state.drawer = true;
            }

            const filterObj = () => {
                const obj = {} as any;
                state.filterList.forEach((item: any) => {
                    obj[item.field.value] = props.showOperator ? `${item.value}${props.separator}${item.operator}` : `${item.value}`;
                })
                return obj;
            };

            // 增加过滤项
            const addFilter = () => {
                //下一组新增过滤
                var filterArr = state.fields.filter((field:any) => !state.filterList.some((item:any) => field.value == item.field.value && !item.field.repeat));
                if(state.fields.length<=0 || filterArr.length<=0){
                	ElMessage.warning("无过滤项");
                    return false;
                }
                const filterNum : any = filterArr[0];
                let item = {
                    field: filterNum,
                    operator: filterNum.operator || 'include',
                    value: ''
                };
                state.filterList?.push(item);
            };

            // 删除过滤项
            const delFilter = (index: number) => {
                state.filterList.splice(index, 1);
            };

            // 过滤项字段变更事件
            const fieldChange = (item: any) => {
                let oldType = item.field.type;
                item.field.type = '';

                nextTick(() => {
                    item.field.type = oldType;
                });
                item.operator = item.field.operator || 'include';
                item.value = '';
            };

            //下拉框显示事件处理异步
            const visibleChange = async(isopen: boolean, item: any) =>{
                if(isopen && item.field.extend.request && !item.field.extend.remote){
                    item.selectLoading = true;
                    try {
                        var data = await item.field.extend.request();
                    }catch (error) {
                        console.log(error);
                    }
                    item.field.extend.data = data;
                    item.selectLoading = false;
                }
            };

            // 下拉框显示事件处理异步搜索
            const remoteMethod = async(query: any, item: any) => {
                if(!item.field.extend.request) {
                    return false;
                }
                if(query !== ''){
                    item.selectLoading = true;
                    try {
                        var data = await item.field.extend.request(query);
                    }catch (error) {
                        console.log(error);
                    }
                    item.field.extend.data = data;
                    item.selectLoading = false;
                }else{
                    item.field.extend.data = [];
                }
            };

            //选择常用过滤
            const selectFilter = (item: any) => {
                //常用过滤回显当前过滤项
                state.filterList = [];
                state.fields.forEach((field: any) => {
                    var filterValue = item.filterObj[field.value];
                    if(filterValue){
                        var operator = filterValue.split("|")[1];
                        var value = filterValue.split("|")[0];
                        if(field.type=='select' && field.extend.multiple){
                            value = value.split(",")
                        }else if(field.type=='daterange'){
                            value = value.split(",")
                        }

                        state.filterList.push({
                            field: field,
                            operator: operator,
                            value:  value
                        });
                    }
                })
                state.filterObjLength = Object.keys(item.filterObj).length;
                emit('filterChange', item.filterObj);
                state.drawer = false;
            };

            const doFilter = () => {
                state.filterObjLength = state.filterList.length;
                emit('filterChange', filterObj());
                state.drawer = false;
            };

            //保存常用
            const doSave = () => {
                ElMessageBox.prompt('请输入常用过滤名称', '另存为常用', {
                    confirmButtonText: '确认',
                    cancelButtonText: '取消',
                    inputPlaceholder: '请输入识别度较高的常用过滤名称',
                    inputPattern: /\S/,
                    inputErrorMessage: '名称不能为空'
                })
                    .then(async ({ value }) => {
                        state.saveLoading = true;
                        const saveObj = {
                            title: value,
                            filterObj: filterObj()
                        }
						state.Filter.push(saveObj);

                        // 保存数据
                        try {
                            var flag = await props.saveFunc(props.filterName, saveObj);
                            setTimeout(()=> {
                                state.saveLoading = false;
                            }, 500);
                        }catch (error) {
                            state.saveLoading = false;
                            return false;
                        }
                        if(!flag){
                            return false;
                        }

                        ElMessage.success(`${props.filterName} 保存常用成功`)
                        state.saveLoading = false;
                    })
                    .catch(() => {
                        //
                    })
            };

            //清空过滤
            const doClear = () => {
                state.filterList = [];
                state.filterObjLength = 0;
                emit('filterChange', filterObj());
            };

            // 页面加载时
            onMounted(() => {
                // 默认显示的过滤项
                state.fields.forEach((item: any) => {
                    if(item.selected){
                        state.filterList.push({
                            field: item,
                            operator: item.operator || 'include',
                            value: ''
                        });
                    }
                });
            });

			return {
                doFilter,
                doSave,
                doClear,
                openFilter,
                addFilter,
                delFilter,
                fieldChange,
                visibleChange,
                remoteMethod,
                selectFilter,
				...toRefs(state),
			};
		},
	});
</script>

<style scoped>
    .tabs-label {padding:0 15px;}

    .nodata {
        height:46px;
        line-height: 46px;
        margin: 15px 0!important;
        border: 1px dashed var(--el-border-color);
        color: var(--el-text-color-placeholder);
        text-align: center;
        border-radius: 3px;
    }

    .back-main {
        padding:20px;
        border-bottom: 1px solid var(--el-border-color);
        background: var(--el-bg-color);
    }
    .back-main h2 {
        font-size: 12px;
        color: var(--el-text-color-placeholder);
        font-weight: normal;
    }
    .back-main table {width: 100%; margin: 15px 0;}
    .back-main table tr {}
    .back-main table span {color: var(--el-text-color-placeholder);}
    .back-main table td {padding:5px 10px 5px 0;}
    .back-main table td:deep(.el-input .el-input__inner)  {vertical-align: top;}
    .back-main table td .el-select {display: block;}
    .back-main table td .el-date-editor.el-input {display: block;width: 100%;}
    .back-main table td .del {
        background: var(--el-bg-color);
        color: var(--el-text-color-placeholder);
        width: 32px;
        height: 32px;
        line-height: 32px;
        text-align: center;
        border-radius:50%;
        font-size: 12px;
        cursor: pointer;
    }
    .back-main table td .del:hover {background: #F56C6C;color: #fff;}

    .root {display: flex;height: 100%;flex-direction: column}
    .root:deep(.el-tabs__header) {margin: 0;}
    .root:deep(.el-tabs__content) {flex: 1; background: var(--el-bg-color);}
    .root:deep(.el-tabs__content) .el-tab-pane{overflow: auto;height:100%;}

</style>