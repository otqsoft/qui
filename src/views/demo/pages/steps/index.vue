<template>
	<q-container :cardMode="getCardMode()" class="steps-container">
		<div >
			<el-steps :active="state.stepsActive" style="padding: 15px" align-center >
				<el-step title="填写转账信息">
					<template #icon>
						<SvgIcon name="iconfont icon-1_round_solid" :size="32" />
					</template>
					<template #description>
						<el-text class="color-text-gray">转账前请确认信息，不要向陌生人转账</el-text>
					</template>
				</el-step>
				<el-step title="确认转账信息">
					<template #icon>
						<SvgIcon name="iconfont icon-2_round_solid" :size="32" />
					</template>
				</el-step>
				<el-step title="完成" >
					<template #icon>
						<SvgIcon name="iconfont icon-3_round_solid" :size="32" />
					</template>
				</el-step>
			</el-steps>

			<div class="steps-container-center">
				<div class="steps-container-center-opt">
					<el-form v-if="state.stepsActive==1" ref="stepForm_1" :model="state.form" :rules="state.rules" label-position="top" class="steps-container-form">
						<el-form-item label="付款账户" prop="paymentAccount" >
							<el-select v-model="state.form.paymentAccount" clearable class="steps-container-width" >
								<el-option label="otqsoft@126.com" value="sakuya@scui.com"></el-option>
								<el-option label="work@126.com" value="lolicode@scui.com"></el-option>
							</el-select>
						</el-form-item>
						<el-form-item label="收款账户" prop="collectionAccount">
							<el-input v-model="state.form.collectionAccount" clearable class="steps-container-width" ></el-input>
						</el-form-item>
						<el-form-item label="收款人姓名" prop="collectionName">
							<el-input v-model="state.form.collectionName" clearable class="steps-container-width" ></el-input>
						</el-form-item>
						<el-form-item label="转账金额" prop="amount">
							<el-input v-model="state.form.amount" class="steps-container-width" ></el-input>
						</el-form-item>
					</el-form>
					<el-form v-if="state.stepsActive==2" ref="stepForm_2" :model="state.form" :rules="state.rules" label-position="top" class="steps-container-form">
						<el-alert title="确认转账后，资金将直接打入对方账户，无法退回。" type="warning" show-icon class="steps-container-width" style="margin-bottom: 15px;"/>
						<el-descriptions :column="1" border class="steps-container-width">
							<el-descriptions-item label="付款账户">{{state.form.paymentAccount}}</el-descriptions-item>
							<el-descriptions-item label="收款账户">{{state.form.collectionAccount}}</el-descriptions-item>
							<el-descriptions-item label="收款人姓名">{{state.form.collectionName}}</el-descriptions-item>
							<el-descriptions-item label="转账金额">{{state.form.amount}} 元</el-descriptions-item>
						</el-descriptions>
						<el-divider class="steps-container-width"></el-divider>
						<el-form-item label="支付密码" prop="payPassword">
							<el-input v-model="state.form.payPassword" show-password placeholder="请输入" class="steps-container-width"></el-input>
						</el-form-item>
					</el-form>
					<div v-if="state.stepsActive==3">
						<el-result icon="success" title="操作成功" sub-title="预计两小时内到账">
							<template #extra>
								<el-button type="primary" @click="again">再转一笔</el-button>
								<el-button>查看账单</el-button>
							</template>
						</el-result>
					</div>
					<div style="padding: 20px">
						<el-button v-if="state.stepsActive>1 && state.stepsActive<3" @click="pre" :disabled="state.submitLoading">上一步</el-button>
						<el-button v-if="state.stepsActive<2" type="primary" @click="next">下一步</el-button>
						<el-button v-if="state.stepsActive==2" type="primary" @click="submit" :loading="state.submitLoading">提 交</el-button>
					</div>
				</div>
			</div>
		</div>
	</q-container>
</template>

<script setup lang="ts" name="pagesSteps">
	import { reactive, getCurrentInstance } from 'vue';
	import { getCardMode } from '/@/utils/common';

	const { proxy } = <any>getCurrentInstance();
	const state = reactive({
		stepsActive: 1,
		submitLoading: false,
		form : {
			paymentAccount: 'otqsoft@126.com',
			collectionAccount: 'test@126.com',
			collectionName: 'otq',
			amount: '',
			payPassword: ''
		},
		rules: {
			paymentAccount: [
				{
					required: true,
					message: '请选择付款账户',
				}
			],
			collectionAccount: [
				{
					required: true,
					message: '请输入收款账户',
				}
			],
			collectionName: [
				{
					required: true,
					message: '请输入收款人姓名',
				}
			],
			amount: [
				{
					required: true,
					message: '请输入转账金额',
				}
			],
			payPassword: [
				{
					required: true,
					message: '需要支付密码才能进行支付',
				}
			]
		},
	});
	// 下一步
	const next = () => {
		const formName = `stepForm_${state.stepsActive}`;
		proxy.$refs[formName].validate((valid : any) => {
			if (valid) {
				state.stepsActive += 1
			}else{
				return false
			}
		});
	};

	// 上一步
	const pre = () => {
		state.stepsActive -= 1;
	};

	// 提交
	const submit = () => {
		const formName = `stepForm_${state.stepsActive}`
		proxy.$refs[formName].validate((valid : any) => {
			if (valid) {
				state.submitLoading = true;
				setTimeout(()=>{
					state.submitLoading = false;
					state.stepsActive += 1;
				},1000);
			}else{
				return false;
			};
		});
	};

	// 再来一次
	const again = () => {
		state.stepsActive = 1;
		state.form.amount = '';
		state.form.payPassword = '';
	};
</script>

<style scoped lang="scss">
	.steps-container {
		&-center {
			display: flex;
			justify-content: center;
			align-items: center;
			&-opt {
				width: 500px;
				padding: 15px;
				text-align: center;
			}
		}

		&-width {
			width: 400px;
		}
	}
</style>
