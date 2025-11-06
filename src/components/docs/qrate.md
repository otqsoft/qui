# QRate 组件

评分组件，支持字符串类型数值绑定。

## 组件描述

`QRate` 组件是一个评分组件，基于 Element Plus 的 Rate 组件封装，支持字符串和数字类型的评分值，并自动进行格式化处理。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| rateValue | Number/String | 1.0 | 评分值 |

## 事件 (Events)

无

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <!-- 数字类型评分 -->
  <QRate :rate-value="4.5" />
  
  <!-- 字符串类型评分 -->
  <QRate rate-value="3.2" />
  
  <!-- 动态评分 -->
  <QRate :rate-value="score" />
</template>

<script setup>
import { ref } from 'vue'
import QRate from '@/components/qrate/index.vue'

const score = ref(4.8)
</script>
```

## 功能特性

- **类型兼容**: 支持数字和字符串类型的评分值
- **自动格式化**: 自动将评分值格式化为一位小数
- **只读模式**: 组件默认为只读模式，用于展示评分
- **响应式**: 支持动态更新评分值

## 格式化规则

组件会自动对评分值进行以下处理：

1. **数字类型**: 使用 `toFixed(1)` 格式化为一位小数
2. **字符串类型**: 先转换为数字，再格式化为一位小数
3. **精度控制**: 保留一位小数，四舍五入

## 注意事项

- 组件默认为只读模式，不支持用户交互
- 评分值会自动格式化为一位小数
- 支持动态更新评分值
- 继承 Element Plus Rate 组件的所有样式和配置 