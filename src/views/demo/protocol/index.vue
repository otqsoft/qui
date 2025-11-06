<template>
	<q-container class="demo-protocol-container" :cardMode="getCardMode()">
		<div style="padding: 0px 15px">
			<div class="demo-protocol-params mb15">
				<el-form ref="formRef" :inline="true" :rules="state.rules" :model="state.formData">
					<el-form-item label="地址" label-width="50px" prop="url">
						<!-- <el-input size="default" v-model="state.formData.url" placeholder="请输入API地址"></el-input> -->
						<el-autocomplete
								v-model="state.formData.url"
								placeholder="请输入API地址"
								clearable
								:fetch-suggestions="querySearch"
								@select="apiSelect"
						>
						</el-autocomplete>
					</el-form-item>
					<el-form-item label="方式">
						<el-select size="default" v-model="state.formData.method" placeholder="提交方式" class="w-50 m-2" clearable>
							<el-option label="get" value="get" />
							<el-option label="post" value="post" />
							<el-option label="put" value="put" />
							<el-option label="delete" value="delete" />
						</el-select>
					</el-form-item>
				</el-form>
				<el-form-item label="参数" label-width="50px">
					<el-input type="textarea" v-model="state.formData.params" placeholder="协议参数"></el-input>
				</el-form-item>
				<el-form-item>
					<el-button icon="ele-Select" size="default" type="primary" class="ml10" @click="doCommit" >
						提交
					</el-button>

					<el-button icon="ele-Refresh" size="default" @click="doClear">
						重置
					</el-button>
				</el-form-item>
			</div>

			<json-viewer :value="state.formData.resdata" boxed sort :show-array-index="false" :expand-depth="5" theme="json-viewer-theme"/>
		</div>
	</q-container>
</template>

<script setup lang="ts" name="protocol">
	import request from '/@/utils/request';
	import { onMounted, reactive, ref, unref } from 'vue';
	import { getCardMode } from '/@/utils/common';

	const formRef = ref<HTMLElement | null>(null);
	const state = reactive({
		restaurants: [],
		formData: {
			url:"",
			method:"post",
			params:"",
			resdata:"",
		},
		rules: {
			url: [{ required: true, message: 'API地址不能为空', trigger: 'change' }],
		}
	});

	const doCommit = () => {
		const formWrap = unref(formRef) as any;
		if (!formWrap) return;
		formWrap.validate((valid: boolean) => {
			if(valid){
				request({
					url: state.formData.url,
					method: state.formData.method,
					params: state.formData.params == "" ? {} : JSON.parse(state.formData.params),
				}).then((resp:any) => {
					const code = resp.code;
					if(code == 0){
						let s = JSON.stringify(resp)
						state.formData.resdata = JSON.stringify(JSON.parse(s), null, '\t');
					}else{
						state.formData.resdata = "数据返回失败:" + resp.message;
					}
				})
				.catch((err)=>{
					state.formData.resdata = "数据返回失败:"+err.message;
				})
			}
		});
	};
	const doClear = () => {
		state.formData = {
			url: "",
			method: "post",
			params: "",
			resdata: "",
		}
	};

	const querySearch = (queryString: string, cb:any) => {
		var restaurants = state.restaurants;
		var results = queryString ? restaurants.filter(createFilter(queryString)) : restaurants;
		// 调用 callback 返回建议列表的数据
		cb(results);
	}

	const createFilter = (queryString: string) => {
		return (restaurant: any) => {
			return (restaurant.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0);
		};
	}

	const apiSelect = (item: any) => {
		state.formData.method = item.method
		state.formData.params = item.params
	}

	function loadData(): any {
		return  [
			{ "value": "/api/v1/system/updateLog/list", "method":"get","params": "{}", "memo":"查询升级日志" },
			{ "value": "/api/v1/system/config/list", "method":"get", "params": "{}", "memo":"查询配置" },
			{ "value": "/api/v1/system/dept/list", "method":"get", "params": "{}", "memo":"查询部门" },
			{ "value": "/api/v1/pub/captcha/get", "method":"get", "params": "{}", "memo":"获取验证码" },
			{ "value": "/api/v1/system/dict/data/getDictData", "method":"get", "params": "{'dictType':'0','defaultValue':'0'}", "memo":"查询数据字典" },
			{ 'value': '/api/v1/system/cache/remove', 'method':'delete', 'params': '{}', 'memo':'清除缓存' },
		];
	}

	// 页面加载时
	onMounted(() => {
		state.restaurants = loadData();
	});
</script>

<style scoped lang="scss">
.response-data-style{
	font-size: inherit !important;
}
</style>
