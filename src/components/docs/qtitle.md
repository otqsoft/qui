# QTitle 组件

自定义标题组件，带有样式化的标题栏。

## 组件描述

`QTitle` 组件用于页面或区块的标题展示，带有左侧高亮竖线和底部分割线，样式美观。

## 属性 (Props)

| 属性名 | 类型   | 默认值 | 说明         |
|--------|--------|--------|--------------|
| title  | String | ''     | 标题文本内容 |

## 事件 (Events)

无

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <QTitle title="用户管理" />
</template>

<script setup>
import QTitle from '@/components/qtitle/index.vue'
</script>
```

## 功能特性

- **样式美观**：带有左侧高亮竖线和底部分割线
- **简洁易用**：只需传入 title 属性即可

## 注意事项

- 组件高度固定为 35px，适合区块或页面标题
- 支持 Element Plus 主题色自适应 