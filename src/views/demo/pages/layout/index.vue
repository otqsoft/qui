<template>
	<div v-if="state.pageLoading">
		<el-main>
			<el-card shadow="never">
				<el-skeleton :rows="1"></el-skeleton>
			</el-card>
			<el-card shadow="never" style="margin-top: 15px;">
				<el-skeleton></el-skeleton>
			</el-card>
		</el-main>
	</div>

	<widgets v-else @on-mounted="onMounted"></widgets>
</template>

<script setup lang="ts" name="custom-layout">
	import { defineAsyncComponent, reactive, onMounted } from 'vue';

	const widgets = defineAsyncComponent(() => import('./widgets/index.vue'));

	const state = reactive({
		pageLoading: true,
	});

	onMounted(() => {
		state.pageLoading = false;
	})

</script>

