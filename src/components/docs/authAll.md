# AuthAll 组件

全部权限验证组件，用于验证用户是否拥有所有指定的权限。

## 组件描述

`AuthAll` 组件是一个权限控制组件，它会检查当前用户是否拥有传入的所有权限，只有当用户拥有所有权限时才显示插槽内容。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| value | Array | [] | 需要验证的权限标识数组 |

## 事件 (Events)

无

## 插槽 (Slots)

| 插槽名 | 说明 |
|--------|------|
| default | 需要根据权限控制显示的内容 |

## 使用示例

```vue
<template>
  <AuthAll :value="['user:add', 'user:edit']">
    <el-button type="primary">用户管理</el-button>
  </AuthAll>
</template>

<script setup>
import AuthAll from '@/components/auth/authAll.vue'
</script>
```

## 工作原理

组件会从 Pinia store 中获取用户的权限列表 (`authBtnList`)，然后使用 `judementSameArr` 工具函数检查传入的权限数组是否完全包含在用户的权限列表中。只有当用户拥有所有指定权限时才显示插槽内容。

## 注意事项

- 需要确保用户信息 store 中已经正确设置了 `authBtnList`
- 权限标识应该与后端返回的权限列表保持一致
- 这是一个严格的权限验证，用户必须拥有所有指定的权限 