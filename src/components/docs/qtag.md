# QTag 组件

自定义标签组件，支持多种颜色和自定义样式。

## 组件描述

`QTag` 组件基于 Element Plus 的 Tag 组件封装，支持自定义颜色、不同类型的标签样式。

## 属性 (Props)

| 属性名   | 类型    | 默认值 | 说明                       |
|----------|---------|--------|----------------------------|
| custom   | Boolean | false  | 是否使用自定义颜色         |
| tagValue | String  | ''     | 标签值（决定自定义颜色类型）|

## 事件 (Events)

继承 Element Plus Tag 的所有事件

## 插槽 (Slots)

| 插槽名   | 说明         |
|----------|--------------|
| default  | 标签内容     |

## 使用示例

```vue
<template>
  <!-- 默认标签 -->
  <QTag>默认标签</QTag>

  <!-- 自定义颜色标签 -->
  <QTag custom tag-value="A">A类标签</QTag>
  <QTag custom tag-value="B">B类标签</QTag>
  <QTag custom tag-value="C">C类标签</QTag>
  <QTag custom tag-value="D">D类标签</QTag>
</template>

<script setup>
import QTag from '@/components/qtag/index.vue'
</script>
```

## 自定义颜色说明

当 `custom` 为 `true` 时，根据 `tagValue` 的不同，标签会显示不同的颜色：
- A: #409EFF
- B: #ff8c00
- C: #F56C6C
- D: #67c23a
- 其他: #409EFF

## 注意事项

- 组件支持所有 Element Plus Tag 的属性和事件
- 可通过插槽自定义标签内容 