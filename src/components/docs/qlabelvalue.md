# QLabelValue 组件

标签+值展示组件，支持多种对齐和自定义内容。

## 组件描述

`QLabelValue` 组件用于以标签+值的形式展示数据，支持自定义标签宽度、对齐方式、分隔符等。

## 属性 (Props)

| 属性名      | 类型   | 默认值   | 说明                 |
|-------------|--------|----------|----------------------|
| label       | String | ''       | 标签文本             |
| labelWidth  | Number | 90       | 标签宽度（像素）     |
| labelAlign  | String | 'right'  | 标签对齐方式         |
| value       | String | ''       | 值内容               |
| valueAlign  | String | 'left'   | 值对齐方式           |
| valueType   | String | ''       | 值文本类型（Element Plus Text type）|
| valueTag    | String | 'span'   | 值标签类型           |
| separator   | String | '：'     | 标签和值之间的分隔符 |

## 事件 (Events)

无

## 插槽 (Slots)

| 插槽名   | 说明         |
|----------|--------------|
| prefix   | 值前自定义内容|
| suffix   | 值后自定义内容|
| default  | 值后附加内容 |

## 使用示例

```vue
<template>
  <QLabelValue label="用户名" :value="user.name" />
  <QLabelValue label="金额" :value="amount" value-type="success" value-tag="strong">
    <template #prefix>￥</template>
    <template #suffix>元</template>
  </QLabelValue>
</template>

<script setup>
import QLabelValue from '@/components/qlabelvalue/index.vue'

const user = { name: '张三' }
const amount = '100.00'
</script>
```

## 功能特性

- **灵活布局**：支持自定义标签宽度、对齐方式
- **多插槽**：支持前缀、后缀和附加内容插槽
- **分隔符可配**：支持自定义分隔符
- **兼容性好**：适合表单、详情页等多种场景

## 注意事项

- 标签和值的宽度和对齐方式可灵活调整
- 插槽内容会插入到值的前后 