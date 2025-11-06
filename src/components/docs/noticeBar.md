# NoticeBar 组件

通知栏组件，支持滚动动画和多种交互模式。

## 组件描述

`NoticeBar` 组件是一个功能丰富的通知栏组件，支持文本滚动、自定义样式、多种交互模式（关闭、链接）等功能。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| mode | String | '' | 通知栏模式，可选值为 'closeable' 或 'link' |
| text | String | '' | 通知文本内容 |
| color | String | 'var(--el-color-warning)' | 通知文本颜色 |
| background | String | 'var(--el-color-warning-light-9)' | 通知背景色 |
| size | Number/String | 14 | 字体大小（像素） |
| height | Number | 40 | 通知栏高度（像素） |
| delay | Number | 1 | 动画延迟时间（秒） |
| speed | Number | 100 | 滚动速率（像素/秒） |
| scrollable | Boolean | false | 是否开启垂直滚动 |
| leftIcon | String | '' | 自定义左侧图标 |
| rightIcon | String | '' | 自定义右侧图标 |

## 事件 (Events)

| 事件名 | 参数 | 说明 |
|--------|------|------|
| close | - | 关闭通知栏事件（mode 为 'closeable' 时触发） |
| link | - | 链接点击事件（mode 为 'link' 时触发） |

## 插槽 (Slots)

| 插槽名 | 说明 |
|--------|------|
| default | 自定义通知内容（当 scrollable 为 true 时使用） |

## 使用示例

```vue
<template>
  <!-- 基础通知栏 -->
  <NoticeBar 
    text="这是一条重要的通知信息"
    color="#409EFF"
    background="#ecf5ff"
  />
  
  <!-- 可关闭的通知栏 -->
  <NoticeBar 
    mode="closeable"
    text="这是一条可以关闭的通知"
    rightIcon="ele-Close"
    @close="onClose"
  />
  
  <!-- 可点击的通知栏 -->
  <NoticeBar 
    mode="link"
    text="点击查看详情"
    rightIcon="ele-ArrowRight"
    @link="onLink"
  />
  
  <!-- 自定义滚动内容 -->
  <NoticeBar 
    :scrollable="true"
    leftIcon="ele-Bell"
  >
    <el-carousel height="40px" direction="vertical" :autoplay="true">
      <el-carousel-item>第一条通知</el-carousel-item>
      <el-carousel-item>第二条通知</el-carousel-item>
      <el-carousel-item>第三条通知</el-carousel-item>
    </el-carousel>
  </NoticeBar>
</template>

<script setup>
import NoticeBar from '@/components/noticeBar/index.vue'

const onClose = () => {
  console.log('通知栏已关闭')
}

const onLink = () => {
  console.log('点击了链接')
}
</script>
```

## 功能特性

- **文本滚动**: 支持水平滚动动画
- **自定义样式**: 支持自定义颜色、背景、字体大小
- **交互模式**: 支持关闭和链接两种交互模式
- **图标支持**: 支持左右两侧自定义图标
- **垂直滚动**: 支持使用插槽实现垂直滚动内容
- **响应式**: 支持窗口大小变化自适应

## 注意事项

- 当 `scrollable` 为 `true` 时，`text` 属性无效，需要使用插槽
- 滚动动画需要文本长度超过容器宽度才会触发
- 右侧图标点击事件只在 `mode` 为 'closeable' 或 'link' 时生效
- 组件会自动计算滚动动画的时间和速度 