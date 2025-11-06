<template>
	<div ref="backRef" class="pdf-preview-wrap">
		<iframe :src="fileUrl" style="width: 100%; height: 100%;"></iframe>	
	</div>
</template>
   
<script lang="ts">
import { toRefs, reactive, defineComponent, getCurrentInstance, onMounted, nextTick } from 'vue';

export default defineComponent({
	name: 'pdfPreview',
	setup() {
		const { proxy } = getCurrentInstance() as any;
		const state = reactive({
			fileUrl: 'static/pdf/web/viewer.html?file=' + 'test.pdf' + '#page=1',
		});

		const resizeBackContainer = () => {
			proxy.$refs.backRef.style.width = window.innerWidth+'px';
			proxy.$refs.backRef.style.height = window.innerHeight-150+'px';
		};

		// 页面加载时
		onMounted(() => {
			nextTick(() => {
				resizeBackContainer();
				window.addEventListener('resize', () => {
					// 屏幕大小自适应，重置容器高宽
					resizeBackContainer();
				});
			});
		});
		
		return {
			resizeBackContainer,
			...toRefs(state),
		};
	},
});
</script>