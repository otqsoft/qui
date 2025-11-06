# Auth 组件

单个权限验证组件，用于根据用户权限控制内容的显示。

## 组件描述

`Auth` 组件是一个权限控制组件，它会检查当前用户是否拥有指定的权限，如果拥有则显示插槽内容，否则隐藏。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| value | String | '' | 需要验证的权限标识 |

## 事件 (Events)

无

## 插槽 (Slots)

| 插槽名 | 说明 |
|--------|------|
| default | 需要根据权限控制显示的内容 |

## 使用示例

```vue
<template>
  <Auth value="user:add">
    <el-button type="primary">添加用户</el-button>
  </Auth>
</template>

<script setup>
import Auth from '@/components/auth/auth.vue'
</script>
```

## 工作原理

组件会从 Pinia store 中获取用户的权限列表 (`authBtnList`)，然后检查传入的 `value` 是否在权限列表中。如果存在则显示插槽内容，否则隐藏。

## 注意事项

- 需要确保用户信息 store 中已经正确设置了 `authBtnList`
- 权限标识应该与后端返回的权限列表保持一致 