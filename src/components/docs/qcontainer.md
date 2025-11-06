# QContainer 组件

自定义容器组件，基于 Element Plus 的 Card 组件封装。

## 组件描述

`QContainer` 组件是一个通用的容器组件，基于 Element Plus 的 Card 组件进行封装，提供了更灵活的布局和样式控制。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| cardMode | Boolean | true | 是否启用卡片模式 |
| header | String | '' | 卡片头部标题 |
| customHeader | Boolean | false | 是否使用自定义头部插槽 |
| contentPadding | Number/String | 15 | 内容区域内边距 |
| boxPadding | Number/String | 15 | 卡片内边距 |

## 事件 (Events)

无

## 插槽 (Slots)

| 插槽名 | 说明 |
|--------|------|
| default | 容器主要内容 |
| header | 自定义头部内容（当 customHeader 为 true 时使用） |

## 使用示例

```vue
<template>
  <!-- 基础容器 -->
  <QContainer header="用户列表">
    <el-table :data="tableData">
      <!-- 表格内容 -->
    </el-table>
  </QContainer>
  
  <!-- 自定义头部 -->
  <QContainer :custom-header="true">
    <template #header>
      <div class="custom-header">
        <span>自定义标题</span>
        <el-button type="primary">操作按钮</el-button>
      </div>
    </template>
    <div>容器内容</div>
  </QContainer>
  
  <!-- 非卡片模式 -->
  <QContainer :card-mode="false" :content-padding="20">
    <div>无卡片样式的容器</div>
  </QContainer>
</template>

<script setup>
import QContainer from '@/components/qcontainer/index.vue'

const tableData = [
  // 表格数据
]
</script>
```

## 功能特性

- **卡片模式**: 支持卡片样式和普通容器样式
- **自定义头部**: 支持自定义头部内容
- **灵活布局**: 支持表格、表单等内容的自动布局
- **响应式设计**: 支持内容区域的自动滚动
- **样式定制**: 支持自定义内边距和样式

## 注意事项

- 当 `cardMode` 为 `false` 时，组件会移除卡片样式和阴影
- 自定义头部插槽只在 `customHeader` 为 `true` 时生效
- 组件内部会自动处理表格和表单的布局样式
- 内容区域支持自动滚动，适合长内容展示 