<template>
	<el-dialog :title="titleMap[mode]" v-model="visible" width="500px" destroy-on-close @closed="emit('closed')">
		<el-form :model="ruleForm" :rules="rules" ref="formRef" size="default" label-width="auto">
			<el-form-item label="所属字典" prop="id">
				<el-cascader v-model="ruleForm.id" :options="dict" :props="dictProps" :show-all-levels="false" clearable style="width:100%;"></el-cascader>
			</el-form-item>
			<el-form-item label="键值" prop="key">
				<el-input v-model="ruleForm.key" clearable placeholder="字典编码" ></el-input>
			</el-form-item>
			<el-form-item label="名称" prop="name">
				<el-input v-model="ruleForm.name" clearable placeholder="字典名称"></el-input>
			</el-form-item>
			<el-form-item label="备注" prop="memo">
				<el-input v-model="ruleForm.memo" clearable placeholder="字典名称"></el-input>
			</el-form-item>
			<el-form-item label="是否启用" prop="parentId">
				<el-switch v-model="ruleForm.enabled" active-value="1" inactive-value="0"></el-switch>
			</el-form-item>
		</el-form>
		<template #footer>
			<span class="dialog-footer">
				<el-button @click="visible=false" class="dialog-footer-button">取 消</el-button>
				<el-button type="primary" @click="onSubmit" class="dialog-footer-button">{{ mode === 'add' ? '添 加' : '修 改' }}</el-button>
			</span>
		</template>
	</el-dialog>
</template>

<script lang="ts">
	import { defineComponent, reactive, ref, toRefs, unref, getCurrentInstance } from 'vue';
	import { dataDict } from '/@/config/dicts/data';
	import { ElMessage } from 'element-plus';

	export default defineComponent({
		name: 'designer-edit-data',
		setup(props, { emit }) {
			const formRef = ref<HTMLElement | null>(null);
			const { proxy } = <any>getCurrentInstance();
			const state = reactive({
				visible: false,
				mode: "add",
				titleMap: {
					add: '新增项',
					edit: '编辑项'
				},
				dict: dataDict.dictKind,
				dictProps: {
					value: "id",
					label: "name",
					emitPath: false,
					checkStrictly: true
				},
				ruleForm: {
					id: "",
					key: "",
					name: "",
					memo: "",
					enabled: 1
				},
				rules: {
					key: [{ required: true, message: '请输入键值'}],
					name: [{ required: true, message: '请输入名称'}]
				},
			});

			const open = (mode: string = 'add') => {
				state.mode = mode;
				state.visible = true;
				return proxy;
			};

			const onSubmit = () => {
				const formWrap = unref(formRef) as any;
				if (!formWrap) return;

				formWrap.validate((valid: boolean) => {
					if (valid) {
						emit('success', state.ruleForm, state.mode);
						state.visible = false;
					}
				});
			};

			const setData = (data: any) => {
				state.ruleForm.id = data.id;
				state.ruleForm.key = data.key;
				state.ruleForm.name = data.name;
				state.ruleForm.memo = data.memo;
				state.ruleForm.enabled = data.enabled;
			};

			return {
				open,
				onSubmit,
				setData,
				formRef,
				...toRefs(state),
			};
		},
	});
</script>

