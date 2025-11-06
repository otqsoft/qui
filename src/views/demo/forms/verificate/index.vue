<template>
	<div>
		<el-card shadow="hover" header="验证">
			<el-form ref="formRef1" :model="form1" :rules="rules1" label-width="100px" status-icon>
				<el-form-item label="必填" prop="required">
					<el-input v-model="form1.required"></el-input>
				</el-form-item>
				<el-form-item label="长度" prop="length">
					<el-input v-model="form1.length" placeholder="长度需为3位"></el-input>
				</el-form-item>
				<el-form-item label="类型" prop="type">
					<el-input v-model="form1.type" placeholder="类型可为string number boolean array date url email等"></el-input>
				</el-form-item>
				<el-form-item label="范围" prop="range">
					<el-input v-model="form1.range" placeholder="请填写范围在3至5位"></el-input>
				</el-form-item>
				<el-form-item label="枚举" prop="enum">
					<el-input v-model="form1.enum" placeholder="请填写admin，user，guest其一"></el-input>
				</el-form-item>
				<el-form-item label="自定义" prop="custom">
					<el-input v-model="form1.custom" placeholder="请填写数字1"></el-input>
				</el-form-item>
				<el-form-item label="异步验证" prop="async">
					<el-input v-model="form1.async" placeholder="请输入最新版本号,form开启status-icon后 可以查看右侧状态"></el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="submit1">验证所有字段</el-button>
					<el-button @click="resetForm('formRef1')">重置</el-button>
				</el-form-item>
			</el-form>
		</el-card>
		<el-card shadow="hover" header="自定义" style="margin-top: 15px;">
			<el-form ref="formRef2" :model="form2" :rules="rules2" label-width="100px" status-icon>
				<el-form-item label="手机号码" prop="phone">
					<el-input v-model="form2.phone"></el-input>
				</el-form-item>
				<el-form-item label="车牌号码" prop="cars">
					<el-input v-model="form2.cars"></el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="submit2">验证所有字段</el-button>
					<el-button @click="resetForm('formRef2')">重置</el-button>
				</el-form-item>
			</el-form>
		</el-card>
	</div>
</template>

<script lang="ts">
	import { toRefs, reactive, getCurrentInstance, defineComponent } from 'vue';
	import { ElMessage } from 'element-plus';
	import { verifyPhone, verifyCars } from './verificate';
	import packageJson from '/root/package.json';

	export default defineComponent({
		name: 'verificate',
		setup() {
			const { proxy } = <any>getCurrentInstance();
			const state = reactive({
				params2: {
					text: '',
				},
				form1: {
					req: '',
				},
				rules1: {
					// required: [ { required: true, message: '请填写' } ],
					length: [ { required: true, len: 3, message: '长度需为3位' } ],
					type: [ { required: true, type: 'email', message: '类型需为email' } ],
					range: [ { required: true, min: 3, max: 5, message: '范围在3至5位' } ],
					enum: [ { required: true, type: 'enum', enum: ['admin', 'user', 'guest'], message: '请填写admin，user，guest其一' } ],
					custom: [ { required: true, validator: (rule: any, value: string)=>{return value === '1'}, message: '请填写数字1' , trigger:'blur'} ],
					async: [
						{
							required: true,
							validator: (rule: any, value: any, callback: any)=>{
								if(value != packageJson.version){
									return callback(new Error('请输入最新版本号：'+ packageJson.version))
								}
								callback();
							},
							trigger: 'blur'
						}
					]
				},
				form2: {
				},
				rules2: {
					phone: [
						{ required: true, message: '请输入手机号码' },
						{ validator: verifyPhone, trigger:'blur' }
					],
					cars: [
						{ required: true, validator: verifyCars, trigger:'blur' }
					]
				}
			});

			const submit1 = () => {
				proxy.$refs.formRef1.validate((valid: boolean) => {
					if(valid)
						ElMessage.success("验证通过")
				})
			};

			const submit2 = () => {
				proxy.$refs.formRef2.validate((valid: boolean) => {
					if (valid) ElMessage.success("验证通过")
				})
			};

			const resetForm = (ref: any) => {
				proxy.$refs[ref].resetFields();
			};

			return {
				submit1,
				submit2,
				resetForm,
				...toRefs(state),
			}
		},
	});
</script>

