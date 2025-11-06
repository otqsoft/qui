<template>
	<q-container :cardMode="getCardMode()">
		<BilLHead ref="headRef" title="采购立项单" billid="FP2232323239BSSS23232" :status="state.status" @onSubmit="doSubmit"></BilLHead>

	</q-container>
</template>

<script setup lang="ts" name="report-bill">
	import { reactive, onMounted, ref, getCurrentInstance, toRaw } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import  BilLHead from '/@/views/components/bill/bill-head.vue';

	const { proxy } = <any>getCurrentInstance();
	const loading = ref(false);
	const tableRef = ref();

	const state = reactive({
		status: 10,
	});

	const doSubmit = (tag: number) => {
		switch (tag) {
			case 0:
				state.status = 20;
				break;
			case 1:
				state.status = 30;
				break;
			case 2:
				state.status = 40;
				break;
			case 3:
				state.status = 10;
				break;
		}
	}

	// 页面加载时
	onMounted(() => {
	});

</script>

<style scoped lang="scss">
	
</style>
