# Auths 组件

部分权限验证组件，用于验证用户是否拥有任意一个指定的权限。

## 组件描述

`Auths` 组件是一个权限控制组件，它会检查当前用户是否拥有传入权限数组中的任意一个权限，如果拥有则显示插槽内容。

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
  <Auths :value="['user:add', 'user:edit', 'user:delete']">
    <el-button type="primary">用户操作</el-button>
  </Auths>
</template>

<script setup>
import Auths from '@/components/auth/auths.vue'
</script>
```

## 工作原理

组件会从 Pinia store 中获取用户的权限列表 (`authBtnList`)，然后遍历传入的权限数组，检查用户是否拥有其中任意一个权限。如果用户拥有任意一个权限则显示插槽内容。

## 注意事项

- 需要确保用户信息 store 中已经正确设置了 `authBtnList`
- 权限标识应该与后端返回的权限列表保持一致
- 这是一个宽松的权限验证，用户只需要拥有其中一个权限即可 