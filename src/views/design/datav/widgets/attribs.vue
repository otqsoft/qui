<template>
	<div class="back">
		<el-collapse v-model="activeTab">
			<el-collapse-item title="背景设置" name="back">
				<el-descriptions :column="1" border size="small">
					<el-descriptions-item width="100" label="宽度">
						<q-input-number v-model="backParams.backWidth" size="small" suffix="px"></q-input-number>
					</el-descriptions-item>
					<el-descriptions-item label="高度">
						<q-input-number v-model="backParams.backHeight" size="small" suffix="px"></q-input-number>
					</el-descriptions-item>
					<el-descriptions-item label="背景颜色">
						<el-color-picker v-model="backParams.backColor" show-alpha :predefine="predefineColors" size="small"/>
					</el-descriptions-item>
					<el-descriptions-item label="背景图片">
						<q-image-select v-model="backParams.backImage" :images="BackImageList" size="small"></q-image-select>
					</el-descriptions-item>
				</el-descriptions>
				<el-button type="primary" round size="small" style="width: 100%; margin: 5px;" @click="backParams.backImage = ''">清除背景图片</el-button>
			</el-collapse-item>
			<el-collapse-item title="属性设置" name="attrib">

			</el-collapse-item>
		</el-collapse>
	</div>
</template>

<script setup lang="ts" name="datav-component-attrib">
	import { onMounted, ref, reactive, watch } from 'vue';
	import { BackImageList } from './resource';

	const activeTab = ref('back');
	const backParams = reactive({
		backWidth: 1920,
		backHeight: 1080,
		backImage: '',
		backColor: '#fff'
	})

	const emit = defineEmits(['backChange']);

	const predefineColors = ref([
		'#323232',
		'#333d78',
		'#363f4f',
		'#373d4b',
		'#394b66',
		'#37425e',
		'#040d25',
	])

	watch(
			backParams,
		(val) => {
			emit('backChange', val);
		},{
			deep: true
		}
	)

	const setBackParams = (params: any) => {
		let path = params.backImage
		if(!path || path === 'url()'){
			backParams.backImage = ''
		}else{
			const match = path.match(/url\((.*?)\)/);
			backParams.backImage = match ? match[1] : '';
		}
	}

	onMounted(() => {
	})

	defineExpose({
		setBackParams,
	})

</script>

<style scoped lang="scss">
	.back {
		:deep(.el-collapse-item__wrap) {
			padding: 2px;
			min-height: 300px;
			border: none;
		}
		:deep(.el-collapse-item__header) {
			padding-left: 5px;
			&:hover {
				color: var(--el-color-primary);
			}
		}
	}
</style>
