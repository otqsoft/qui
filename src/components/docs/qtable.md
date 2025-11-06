# QTable 组件

自定义表格组件，支持多种功能和样式，分为 v1/v2 两个版本。

## 组件描述

`QTable` 组件基于 Element Plus 的 Table 组件封装，支持分页、选择、导出、列设置、树形表格等多种功能，适合数据展示和管理场景。

## 主要属性 (Props)

### 通用属性
| 属性名           | 类型           | 默认值         | 说明                       |
|------------------|----------------|----------------|----------------------------|
| rowKey           | String         | 'key'          | 行主键字段                 |
| pageSize         | Number         | 20             | 每页显示条数               |
| pageSizes        | Array          | [10,20,30,40,50]| 分页可选条数               |
| layout           | String         | 'total, sizes, prev, pager, next, jumper' | 分页布局 |
| size             | String         | 'default'      | 表格尺寸                   |
| border           | Boolean        | false          | 是否显示纵向边框           |
| stripe           | Boolean        | false          | 是否显示斑马纹             |
| footerVisible    | Boolean        | true           | 是否显示底部工具栏         |
| footerButton     | Boolean        | true           | 是否显示底部操作按钮       |
| globalTitle      | String         | 'table'        | 导出时默认文件名           |
| isSerialNo       | Boolean        | false          | 是否显示序号列             |
| isSelection      | Boolean        | true           | 是否显示多选列             |
| recordCount      | Number         | 0              | 总记录数                   |
| loading          | Boolean        | false          | 加载状态                   |
| exportColumns    | Array          | []             | 导出列配置                 |
| autoColumnWidth  | Boolean        | true           | 是否自动列宽               |
| paginationSmall  | Boolean        | true           | 是否小型分页               |
| paginationVisible| Boolean        | true           | 是否显示分页               |
| rowClick         | Function       | null           | 行点击事件                 |
| highlightCurrentRow | Boolean      | false          | 高亮当前行                 |
| select           | Function       | null           | 选择事件                   |
| selectAll        | Function       | null           | 全选事件                   |
| showHeader       | Boolean        | true           | 是否显示表头               |
| rowStyle         | Function       | null           | 行样式回调                 |
| cellStyle        | Function       | null           | 单元格样式回调             |

### v2 版本专有属性
| 属性名           | 类型           | 默认值         | 说明                       |
|------------------|----------------|----------------|----------------------------|
| tableName        | String         | ''             | 表格名称                   |
| columns          | Array          | []             | 列配置                     |
| remoteSort       | Boolean        | false          | 远程排序                   |
| remoteFilter     | Boolean        | false          | 远程过滤                   |
| remoteSummary    | Boolean        | false          | 远程合计                   |
| summary          | Object         | {}             | 合计数据                   |
| summaryMethod    | Function       | null           | 本地合计方法               |

## 事件 (Events)

| 事件名         | 参数           | 说明                 |
|----------------|----------------|----------------------|
| selectData     | 选中数据数组   | 多选变化时触发       |
| ...            | ...            | 继承 Element Plus Table 的所有事件 |

## 插槽 (Slots)

| 插槽名   | 说明         |
|----------|--------------|
| default  | 自定义表格列 |
| empty    | 空数据插槽   |

## 使用示例

```vue
<template>
  <QTable :row-key="'id'" :page-size="10" :is-selection="true" :is-serial-no="true" :export-columns="columns" :loading="loading" @selectData="onSelect">
    <el-table-column prop="name" label="姓名" />
    <el-table-column prop="age" label="年龄" />
  </QTable>
</template>

<script setup>
import QTable from '@/components/qtable/v1/index.vue' // 或 v2/index.vue
import { ref } from 'vue'

const columns = [
  { prop: 'name', label: '姓名' },
  { prop: 'age', label: '年龄' }
]
const loading = ref(false)
const onSelect = (list) => {
  console.log('选中数据', list)
}
</script>
```

## 功能特性

- **分页/多选/序号**：支持分页、多选、序号列
- **导出/刷新/列设置**：支持表格导出、刷新、列显示设置
- **树形表格**：支持树形数据展示（需配合 useRenderTableTree）
- **自定义列/样式**：支持自定义列、行/单元格样式
- **v2增强**：支持自定义列配置、远程排序/过滤/合计、列拖拽、列显示隐藏等

## 注意事项

- v1/v2 版本用法类似，v2 功能更丰富，推荐新项目优先使用
- 需配合 Element Plus Table 相关依赖
- 导出功能依赖 js-table2excel
- 复杂表格建议使用 v2 版本 