# QContextMenu 组件

自定义上下文菜单组件。

## 组件描述

`QContextMenu` 组件是一个上下文菜单组件，用于实现右键菜单功能。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| title | String | '' | 菜单标题 |

## 事件 (Events)

无

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <QContextMenu title="操作菜单">
    <!-- 菜单内容 -->
  </QContextMenu>
</template>

<script setup>
import QContextMenu from '@/components/qcontextmenu/index.vue'
</script>
```

## 注意事项

- 此组件目前功能较为简单，主要用于基础结构
- 可以根据具体需求扩展更多功能 