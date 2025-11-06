# QMini StatusIndicator 组件

状态指示器组件，支持多种状态和脉冲动画。

## 组件描述

`QMini StatusIndicator` 组件用于显示不同类型的状态点，支持多种颜色和脉冲动画效果，常用于列表、卡片等状态标识。

## 属性 (Props)

| 属性名 | 类型    | 默认值   | 说明           |
|--------|---------|----------|----------------|
| type   | String  | 'primary'| 状态类型（颜色）|
| pulse  | Boolean | false    | 是否显示脉冲动画|

## 事件 (Events)

无

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <QMiniStatusIndicator type="success" />
  <QMiniStatusIndicator type="danger" :pulse="true" />
  <QMiniStatusIndicator type="warning" />
</template>

<script setup>
import QMiniStatusIndicator from '@/components/qmini/statusindicator.vue'
</script>
```

## 状态类型说明

- primary: 主题色
- success: 成功色
- warning: 警告色
- danger: 危险色
- info: 信息色

## 功能特性

- **多种状态**：支持多种颜色类型
- **脉冲动画**：可选脉冲扩散动画，突出当前状态
- **小巧简洁**：适合在表格、卡片等场景中使用

## 注意事项

- 组件宽高为 8px，圆形显示
- 脉冲动画通过 pulse 属性控制 