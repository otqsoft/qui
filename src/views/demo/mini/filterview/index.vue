<template>
    <q-container :cardMode="getCardMode()">
        <div style="padding: 0 15px">
            <q-filter-view filterName="test" :options="state.options" @filterChange="doChange" :saveFunc="doSave">

            </q-filter-view>

            <json-viewer class="js-theme" style="margin: 15px 0; min-height: 300px" :value="state.resutl" expanded :show-array-index="false" :expand-depth="5" theme="json-viewer-theme"/>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="testOther">
	import { reactive, ref } from 'vue';
    import { getCardMode } from '/@/utils/common';
    import { getTypeList } from '/@/api/system/dict/type';
    import { getConfigList } from '/@/api/system/config';

    const state = reactive({
        resutl: {},
        options: [
            {
                label: '订单号',
                value: 'id',
                type: 'text',
                selected: true,
                placeholder: '请输入订单号'
            },
            {
                label: '类型',
                value: 'type',
                type: 'select',
                operator: '=',
                selected: true,
                placeholder: '请选择类型',
                extend: {
                    data:[
                        {
                            label: "选项1",
                            value: "1"
                        },
                        {
                            label: "选项2",
                            value: "2"
                        }
                    ]
                }
            },
            {
                label: '类型(多选)',
                value: 'type2',
                type: 'select',
                operator: '=',
                placeholder: '请选择类型',
                extend: {
                    multiple: true,
                    data:[
                        {
                            label: "选项1",
                            value: "1"
                        },
                        {
                            label: "选项2",
                            value: "2"
                        }
                    ]
                }
            },
            {
                label: '字典(远程异步)',
                value: 'noticeType',
                type: 'select',
                operator: '=',
                placeholder: '请选择字典类型',
                extend: {
                    request: async () => {
                        var list = await getTypeList({});
                        return list.data.dictTypeList.map((item : any) => {
                            return {
                                label: item.dictName,
                                value: item.dictId
                            }
                        })
                    }
                }
            },
            {
                label: '参数(远程)',
                value: 'noticeType2',
                type: 'select',
                operator: '=',
                placeholder: '请输入关键词后检索',
                extend: {
                    remote: true,
                    request: async (query: any) => {
                        var data = {
                            keyword: query,
                        }
                        var list = await getConfigList({});
                        return list.data.list.map((item:any) => {
                            return {
                                label: item.configName,
                                value: item.configId
                            }
                        })
                    }
                }
            },
            {
                label: '关键词(标签)',
                value: 'tags',
                type: 'tags',
                operator: 'include',
                operators: [
                    {
                        label: '包含',
                        value: 'include',
                    },
                    {
                        label: '不包含',
                        value: 'notinclude',
                    }
                ]
            },
            {
                label: '开关(可重复)',
                value: 'switch',
                type: 'switch',
                repeat: true,
                operator: '='
            },
            {
                label: '日期单选',
                value: 'date',
                type: 'date',
                operator: '=',
                operators: [
                    {
                        label: '等于',
                        value: '=',
                    },
                    {
                        label: '不等于',
                        value: '!=',
                    }
                ]
            },
            {
                label: '日期范围',
                value: 'date2',
                type: 'daterange'
            },
            {
                label: '自定义日期',
                value: 'date3',
                type: 'customDate',
                placeholder: '请选择月份',
                extend: {
                    dateType: 'month',
                    valueFormat: 'YYYY-MM'
                }
            }
        ]
    });

    const doChange = (data: any) => {
        state.resutl = data || {};
    };

    const doSave = (name: string, obj: Object) => {
        console.log("xxx", name, obj)
    };

</script>

<style scoped lang="scss">
    .js-theme {
        background: var(--el-bg-color);
        border-color: var(--el-border-color);
        white-space: nowrap;
        color: var(--el-text-color-primary);
        font-size: 14px;
        font-family: Consolas, Menlo, Courier, monospace;

        .jv-ellipsis {
            color: var(--el-text-color-primary);
            background-color: var(--el-bg-color);
            display: inline-block;
            line-height: 0.9;
            font-size: 0.9em;
            padding: 0px 4px 2px 4px;
            border-radius: 3px;
            vertical-align: 2px;
            cursor: pointer;
            user-select: none;
        }
        .jv-button { color: var(--el-color-primary) }
        .jv-key { color: var(--el-text-color-primary) }
        .jv-item {
            &.jv-array { color: var(--el-text-color-primary) }
            &.jv-boolean { color: #fc1e70 }
            &.jv-function { color: #067bca }
            &.jv-number { color: #fc1e70 }
            &.jv-number-float { color: #fc1e70 }
            &.jv-number-integer { color: #fc1e70 }
            &.jv-object { color: var(--el-text-color-primary) }
            &.jv-undefined { color: #e08331 }
            &.jv-string {
                color: var(--el-color-primary);
                word-break: break-word;
                white-space: normal;
            }
        }
        .jv-code {
            .jv-toggle {
                &:before {
                    padding: 0px 2px;
                    border-radius: 2px;
                }
                &:hover {
                    &:before {
                        background: var(--el-color-primary);
                    }
                }
            }
        }
    }
</style>