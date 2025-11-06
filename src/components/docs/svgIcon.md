# SvgIcon 组件

SVG图标组件，支持多种图标类型的显示。

## 组件描述

`SvgIcon` 组件是一个通用的图标显示组件，支持 Element Plus 内置图标、自定义 SVG 图标、在线图片链接等多种图标类型。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| name | String | - | 图标名称或路径 |
| size | Number | 14 | 图标大小（像素） |
| color | String | - | 图标颜色 |

## 事件 (Events)

无

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <!-- Element Plus 图标 -->
  <SvgIcon name="ele-Edit" :size="20" color="#409EFF" />
  
  <!-- 自定义 SVG 图标 -->
  <SvgIcon name="q-icon-user" :size="16" color="#67C23A" />
  
  <!-- 在线图片 -->
  <SvgIcon name="https://example.com/icon.png" :size="24" />
  
  <!-- 本地图片 -->
  <SvgIcon name="/src/assets/logo.png" :size="32" />
</template>

<script setup>
import SvgIcon from '@/components/svgIcon/index.vue'
</script>
```

## 支持的图标类型

1. **Element Plus 图标**: 以 `ele-` 开头的图标名称
2. **自定义 SVG 图标**: 以 `q-icon-` 开头的图标名称
3. **在线图片**: 以 `https://` 或 `http://` 开头的 URL
4. **本地图片**: 以 `/src`、`/assets` 或 `VITE_PUBLIC_PATH` 开头的路径

## 工作原理

组件会根据传入的 `name` 属性判断图标类型：
- 如果是 Element Plus 图标，使用 `<component>` 动态组件渲染
- 如果是图片链接，使用 `<img>` 标签显示
- 其他情况使用 CSS 类名显示

## 注意事项

- 确保 Element Plus 图标已正确注册
- 自定义 SVG 图标需要提前注册到全局组件中
- 在线图片需要确保网络可访问
- 本地图片路径需要确保文件存在 