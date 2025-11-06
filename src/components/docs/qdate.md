# QDate 组件

日期选择器组件，基于 Element Plus 的 DatePicker 组件封装。

## 组件描述

`QDate` 组件是一个日期选择器组件，基于 Element Plus 的 DatePicker 进行封装，提供了常用的日期选择功能和快捷选项。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| type | String | 'date' | 日期选择器类型 |
| fmt | String | 'YYYY-MM-DD' | 日期格式 |
| separator | String | '-' | 日期范围分隔符 |

## 事件 (Events)

继承 Element Plus DatePicker 的所有事件

## 插槽 (Slots)

继承 Element Plus DatePicker 的所有插槽

## 使用示例

```vue
<template>
  <!-- 单个日期选择 -->
  <QDate v-model="date" />
  
  <!-- 日期范围选择 -->
  <QDate 
    v-model="dateRange" 
    type="daterange"
    fmt="YYYY-MM-DD"
  />
  
  <!-- 月份选择 -->
  <QDate 
    v-model="month" 
    type="month"
    fmt="YYYY-MM"
  />
  
  <!-- 年份选择 -->
  <QDate 
    v-model="year" 
    type="year"
    fmt="YYYY"
  />
</template>

<script setup>
import { ref } from 'vue'
import QDate from '@/components/qdate/index.vue'

const date = ref('')
const dateRange = ref([])
const month = ref('')
const year = ref('')
</script>
```

## 快捷选项

当 `type` 为 `daterange` 时，组件会自动提供以下快捷选项：

- **最近一周**: 选择最近7天的日期范围
- **最近一月**: 选择最近30天的日期范围  
- **最近3个月**: 选择最近90天的日期范围

## 功能特性

- **多种类型**: 支持日期、日期范围、月份、年份等多种选择类型
- **快捷选项**: 日期范围选择提供常用快捷选项
- **格式定制**: 支持自定义日期格式
- **完全兼容**: 继承 Element Plus DatePicker 的所有功能和属性

## 注意事项

- 快捷选项只在 `type` 为 `daterange` 时生效
- 日期格式需要与后端接口保持一致
- 组件会自动处理日期格式转换 