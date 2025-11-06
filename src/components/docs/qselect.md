# QSelect 组件

自定义下拉选择框组件，支持拼音检索。

## 组件描述

`QSelect` 组件是一个增强版的下拉选择框组件，基于 Element Plus 的 Select 组件封装，支持拼音检索、搜索过滤、选项禁用等功能。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| options | Array | [] | 选项数据数组 |
| filter | Array | [] | 需要禁用的选项数组 |
| searchVisible | Boolean | false | 是否显示搜索框 |
| emptyVisible | Boolean | true | 是否显示空状态提示 |
| labelField | String | 'label' | 显示字段名 |
| valueField | String | 'value' | 值字段名 |
| expendList | Boolean | false | 是否展开显示选项值 |

## 事件 (Events)

继承 Element Plus Select 的所有事件

## 插槽 (Slots)

继承 Element Plus Select 的所有插槽

## 使用示例

```vue
<template>
  <!-- 基础选择框 -->
  <QSelect 
    v-model="selected" 
    :options="options"
    placeholder="请选择"
  />
  
  <!-- 带搜索功能 -->
  <QSelect 
    v-model="selected" 
    :options="options"
    :search-visible="true"
    placeholder="请输入搜索"
  />
  
  <!-- 禁用某些选项 -->
  <QSelect 
    v-model="selected" 
    :options="options"
    :filter="disabledOptions"
    placeholder="请选择"
  />
  
  <!-- 展开显示选项值 -->
  <QSelect 
    v-model="selected" 
    :options="options"
    :expend-list="true"
    placeholder="请选择"
  />
</template>

<script setup>
import { ref } from 'vue'
import QSelect from '@/components/qselect/index.vue'

const selected = ref('')
const options = [
  { label: '选项1', value: '1' },
  { label: '选项2', value: '2' },
  { label: '选项3', value: '3' }
]

const disabledOptions = [
  { field: { label: '选项1', value: '1', repeat: false } }
]
</script>
```

## 功能特性

- **拼音检索**: 支持中文拼音搜索
- **搜索过滤**: 支持关键词搜索过滤
- **选项禁用**: 支持禁用特定选项
- **展开显示**: 支持同时显示标签和值
- **空状态提示**: 自定义空状态显示
- **完全兼容**: 继承 Element Plus Select 的所有功能

## 搜索功能

当 `searchVisible` 为 `true` 时，组件会显示搜索框，支持以下搜索方式：

1. **值匹配**: 直接匹配选项的 value 字段
2. **标签匹配**: 匹配选项的 label 字段
3. **拼音匹配**: 匹配选项标签的拼音

## 选项禁用

通过 `filter` 属性可以禁用特定选项：

```javascript
const filter = [
  { 
    field: { 
      label: '选项1', 
      value: '1', 
      repeat: false  // repeat 为 false 时禁用
    } 
  }
]
```

## 注意事项

- 搜索功能支持中文拼音检索
- 禁用的选项会显示为灰色且不可选择
- 展开模式会同时显示标签和值
- 组件会自动处理选项数据的更新 