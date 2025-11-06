# QLinkLabel 组件

带有点击事件的标签组件，样式类似输入框。

## 组件描述

`QLinkLabel` 组件用于展示可点击的标签内容，支持图标显示和点击事件，常用于定位、跳转等场景。

## 属性 (Props)

| 属性名 | 类型    | 默认值 | 说明           |
|--------|---------|--------|----------------|
| text   | String  | ''     | 标签文本内容   |
| icon   | Boolean | false  | 是否显示图标   |

## 事件 (Events)

| 事件名 | 参数 | 说明         |
|--------|------|--------------|
| click  | -    | 标签点击事件 |

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <QLinkLabel text="定位" icon @click="handleClick" />
</template>

<script setup>
import QLinkLabel from '@/components/qlinklabel/index.vue'

const handleClick = () => {
  console.log('标签被点击')
}
</script>
```

## 功能特性

- **可点击**：支持 click 事件
- **图标支持**：可选显示定位图标
- **样式美观**：外观类似输入框，支持主题色高亮

## 注意事项

- 组件高度固定为 32px，适合表单、卡片等场景
- 鼠标悬浮时高亮显示 