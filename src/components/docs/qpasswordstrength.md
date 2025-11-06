# QPasswordStrength 组件

密码强度检测组件，实时显示密码强度等级。

## 组件描述

`QPasswordStrength` 组件是一个密码强度检测组件，能够实时分析密码的复杂度并显示相应的强度等级。

## 属性 (Props)

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| modelValue | String | '' | 需要检测的密码值 |

## 事件 (Events)

无

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <div class="password-form">
    <el-input 
      v-model="password" 
      type="password" 
      placeholder="请输入密码"
    />
    <QPasswordStrength v-model="password" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import QPasswordStrength from '@/components/qpasswordstrength/index.vue'

const password = ref('')
</script>
```

## 强度等级说明

| 等级 | 宽度 | 颜色 | 说明 |
|------|------|------|------|
| 0 | 0% | 透明 | 无密码 |
| 1 | 20% | 红色 | 长度不足6位 |
| 2 | 40% | 红色 | 包含数字 |
| 3 | 60% | 橙色 | 包含小写字母 |
| 4 | 80% | 绿色 | 包含大写字母 |
| 5 | 100% | 绿色 | 包含特殊字符且无连续字符 |

## 检测规则

组件会根据以下规则评估密码强度：

1. **长度检查**: 密码长度至少6位
2. **数字检查**: 包含数字字符
3. **小写字母检查**: 包含小写字母
4. **大写字母检查**: 包含大写字母
5. **连续字符检查**: 不包含连续3位相同字符
6. **特殊字符检查**: 包含特殊字符

## 功能特性

- **实时检测**: 密码输入时实时更新强度显示
- **可视化**: 通过进度条和颜色直观显示强度
- **多维度评估**: 从多个维度评估密码复杂度
- **响应式设计**: 支持不同屏幕尺寸

## 注意事项

- 强度等级是累加的，满足的条件越多等级越高
- 组件会自动监听密码值的变化
- 强度条使用 CSS 变量，支持主题定制 