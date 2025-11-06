# IconSelector 组件

图标选择器组件，支持多种图标库的选择和搜索。

## 组件描述

`IconSelector` 组件是一个功能完整的图标选择器，支持阿里图标库、Element Plus 图标库和 FontAwesome 图标库，提供搜索、预览和选择功能。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| modelValue | String | - | 双向绑定的图标值 |
| prepend | String | 'ele-Pointer' | 输入框前置图标 |
| placeholder | String | '请输入内容搜索图标或者选择图标' | 输入框占位文本 |
| size | String | 'default' | 输入框大小 |
| title | String | '请选择图标' | 弹窗标题 |
| disabled | Boolean | false | 是否禁用 |
| clearable | Boolean | true | 是否可清空 |
| emptyDescription | String | '无相关图标' | 空状态描述文字 |

## 事件 (Events)

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:modelValue | (value: string) | 图标值更新事件 |
| get | (value: string) | 选择图标事件 |
| clear | (value: string) | 清空图标事件 |

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <IconSelector 
    v-model="selectedIcon"
    placeholder="请选择图标"
    @get="onIconSelect"
    @clear="onIconClear"
  />
</template>

<script setup>
import { ref } from 'vue'
import IconSelector from '@/components/iconSelector/index.vue'

const selectedIcon = ref('')

const onIconSelect = (icon) => {
  console.log('选择的图标:', icon)
}

const onIconClear = () => {
  console.log('图标已清空')
}
</script>
```

## 支持的图标库

1. **阿里图标库 (ali)**: 使用 `iconfont` 前缀
2. **Element Plus 图标库 (ele)**: 使用 `ele-` 前缀
3. **FontAwesome 图标库 (awe)**: 使用 `fa` 前缀

## 功能特性

- **搜索功能**: 支持图标名称搜索
- **分类展示**: 按图标库分类显示
- **实时预览**: 选择时实时预览图标
- **响应式设计**: 支持窗口大小变化
- **双向绑定**: 支持 v-model 双向绑定

## 注意事项

- 需要确保图标库的样式文件已正确引入
- 组件会自动加载图标库数据，首次使用可能需要等待加载
- 搜索功能支持模糊匹配
- 组件会根据选择的图标自动切换到对应的图标库标签页 