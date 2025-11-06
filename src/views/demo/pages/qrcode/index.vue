<template>
	<q-container :cardMode="getCardMode()">
		<div style="padding: 0 20px 20px 20px">
			<el-space size="large" wrap>
				<el-card shadow="hover" class="code-card-box">
					<q-qrcode :text="state.qrcode" :logoSize="30" logo="/images/logo.png"></q-qrcode>
				</el-card>
				<el-card shadow="hover" class="code-card-box">
					<q-qrcode :text="state.qrcode"></q-qrcode>
				</el-card>
				<el-card shadow="hover" class="code-card-box">
					<q-qrcode :text="state.qrcode" colorDark="#0a69f6" ></q-qrcode>
				</el-card>
			</el-space>
		</div>
	</q-container>
</template>

<script setup lang="ts" name="qrcode">
	import { reactive, getCurrentInstance } from 'vue';
	import { getCardMode } from '/@/utils/common';

	const { proxy } = <any>getCurrentInstance();
	const state = reactive({
		qrcode: 'qui-master ' + import.meta.env.VITE_API_URL + ":" + import.meta.env.VITE_PORT,
	});
</script>

<style scoped lang="scss">
	.code-card-box{
		width: 200px;
		height: 200px;
		padding: 0 20px;
	}
</style>