# QInputNumber 组件

自定义数值型输入框组件，支持格式化显示。

## 组件描述

`QInputNumber` 组件是一个数值输入框组件，基于 Element Plus 的 Input 组件封装，支持千分位格式化显示和自定义后缀。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| suffix | String | '' | 输入框后缀 |
| format | String | '0.##' | 数字格式化规则 |
| focusAlign | String | 'center' | 聚焦时对齐方式 |

## 事件 (Events)

继承 Element Plus Input 的所有事件

## 插槽 (Slots)

继承 Element Plus Input 的所有插槽

## 使用示例

```vue
<template>
  <!-- 基础数值输入 -->
  <QInputNumber v-model="amount" />
  
  <!-- 带后缀的数值输入 -->
  <QInputNumber 
    v-model="price" 
    suffix="元"
    format="0.00"
  />
  
  <!-- 百分比输入 -->
  <QInputNumber 
    v-model="percentage" 
    suffix="%"
    format="0.0"
  />
  
  <!-- 自定义格式化 -->
  <QInputNumber 
    v-model="number" 
    format="0,000.00"
    focus-align="right"
  />
</template>

<script setup>
import { ref } from 'vue'
import QInputNumber from '@/components/qinputnumber/index.vue'

const amount = ref(0)
const price = ref(0)
const percentage = ref(0)
const number = ref(0)
</script>
```

## 功能特性

- **千分位格式化**: 支持数字的千分位显示
- **自定义后缀**: 支持添加单位、符号等后缀
- **格式化规则**: 支持自定义数字格式化规则
- **对齐方式**: 支持聚焦时的对齐方式设置
- **完全兼容**: 继承 Element Plus Input 的所有功能

## 格式化规则说明

- `0`: 数字占位符，如果该位置没有数字则显示0
- `#`: 数字占位符，如果该位置没有数字则不显示
- `.`: 小数点
- `,`: 千分位分隔符

## 注意事项

- 组件使用 `v-thousands` 指令实现千分位格式化
- 格式化只在显示时生效，实际值仍然是数字
- 聚焦时会显示原始数值，失去焦点时显示格式化后的数值 