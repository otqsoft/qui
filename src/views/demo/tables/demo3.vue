<template>
	<q-container :cardMode="getCardMode()">
		<el-form ref="ruleFormRef" :model="state.form" :rules="state.rules" label-width="50px">
			<el-form-item label="标题" prop="title">
				<el-input v-model="state.form.title"></el-input>
			</el-form-item>
			<el-form-item label="表格" prop="list">
				<q-form-table ref="table" v-model="state.form.list" :addTemplate="state.addTemplate" @add="addData" drag-sort placeholder="暂无数据">
					<el-table-column prop="time" label="时间" width="180">
						<template #default="scope">
							<el-time-select v-model="scope.row.time"></el-time-select>
						</template>
					</el-table-column>
					<el-table-column prop="type" label="类型" width="180">
						<template #default="scope">
							<el-select v-model="scope.row.type" placeholder="请选择">
								<el-option v-for="item in state.typeDic" :key="item.value" :label="item.label" :value="item.value"></el-option>
							</el-select>
						</template>
					</el-table-column>
					<el-table-column prop="open" label="选中" width="85" align="center">
						<template #default="scope">
							<el-checkbox v-model="scope.row.checked"></el-checkbox>
						</template> 
					</el-table-column>
					<el-table-column prop="open" label="开关" width="80" align="center">
						<template #default="scope">
							<el-switch v-model="scope.row.open"></el-switch>
						</template>
					</el-table-column>
					<el-table-column prop="memo" label="备注" min-width="180">
						<template #default="scope">
							<el-input v-model="scope.row.memo" placeholder="请输入内容"></el-input>
						</template>
					</el-table-column>
				</q-form-table>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="submitForm">保存</el-button>
				<el-button @click="resetForm">重置</el-button>
			</el-form-item>
		</el-form>
	</q-container>
</template>

<script setup lang="ts" name="tableDemo3">
	import { reactive, onMounted, ref } from 'vue';
	import { getCardMode } from '/@/utils/common';

	const ruleFormRef = ref();
	const state = reactive({
		addTemplate: {
			time: '',
			type: '',
			memo: '',
			open: true,
			checked: false
		},
		form: {
			title: "xxx",
			list: [
				{ time: '09:00', type: '1', memo: 'test', open: true, checked: true },
				{ time: '10:00', type: '0', memo: 'q-form-table', open: false, checked: true },
				{ time: '11:00', type: '0', memo: '', open: false, checked: false },
			]
		},
		typeDic: [
			{ label: "禁用", value: "0" },
			{ label: "启用", value: "1" }
		],
		rules: {
			title: [
				{required: true, message: '请输入标题', trigger: 'blur'}
			]
		}
	});

	const submitForm = () => {
		ruleFormRef.value.validate((valid: boolean) => {
			if(valid){
				alert('提交成功, 请看控制台输出');
				console.log(state.form);
			}else{
				return false;
			};
		})
	};

	const resetForm = () => {
		ruleFormRef.value.resetFields();
	};

	const addData = (v: any) => {
		console.log("q-form-table: add ", v);
	};

	onMounted(() => {

	});

</script>