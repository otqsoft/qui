# QCropper 组件

图片裁剪组件，基于 cropperjs 封装，支持多种裁剪和上传场景。

## 组件描述

`QCropper` 组件用于图片裁剪和预览，支持自定义裁剪比例、压缩率、上传接口等，适合头像、图片上传等场景。

## 属性 (Props)

| 属性名      | 类型    | 默认值 | 说明                       |
|-------------|---------|--------|----------------------------|
| title       | String  | ''     | 弹窗标题                   |
| compress    | Number  | 1      | 图片压缩率（0-1）          |
| aspectRatio | Number  | NaN    | 裁剪框宽高比（如1/1、4/3） |
| uploadUrl   | String  | ''     | 上传接口地址（可选）       |

## 事件 (Events)

| 事件名         | 参数                        | 说明                 |
|----------------|-----------------------------|----------------------|
| cropperChange  | base64, uploadResult        | 裁剪完成时触发       |

## 插槽 (Slots)

无

## 使用示例

```vue
<template>
  <q-cropper ref="cropperRef" title="裁剪头像" :aspect-ratio="1" :compress="0.8" :upload-url="uploadUrl" @cropperChange="onCrop" />
  <el-button @click="openCropper">打开裁剪</el-button>
</template>

<script setup>
import { ref } from 'vue'
import QCropper from '@/components/qcropper/index.vue'

const cropperRef = ref()
const uploadUrl = '/api/upload'

const openCropper = () => {
  cropperRef.value.openDialog('图片URL或Base64')
}

const onCrop = (base64, uploadResult) => {
  console.log('裁剪结果', base64, uploadResult)
}
</script>
```

## 功能特性

- **多尺寸预览**：支持多种尺寸的图片预览
- **自定义比例**：支持自由/固定比例裁剪
- **压缩率可调**：支持图片压缩率设置
- **上传集成**：可集成上传接口，支持上传成功/失败回调
- **裁剪数据导出**：支持导出 base64、Blob、File 格式

## 注意事项

- 需引入 cropperjs 依赖
- 上传图片大小建议不超过 2MB
- 支持 JPG/PNG 格式图片 