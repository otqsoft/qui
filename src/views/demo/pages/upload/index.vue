<template>
	<q-container :cardMode="getCardMode()">
		<div class="upload-item">
			<h4>文件上传</h4>
			<q-upload-file v-model="state.fileurl" :apiObj="state.uploadApi" :limit="3" :data="{otherData:'demo'}" tip="最多上传3个文件,单个文件不要超过10M,请上传xlsx/docx格式文件">
				<el-button type="primary" icon="el-icon-upload">上传附件</el-button>
			</q-upload-file>
		</div>

		<div class="upload-item">
		<div class="upload-item">
			<h4>文件上传(值为对象数组,适合保存原始文件名)</h4>
			<q-upload-file v-model="state.fileurlArr" :apiObj="state.uploadApi" :limit="3" tip="最多上传3个文件,单个文件不要超过10M,请上传xlsx/docx格式文件">
				<el-button type="primary" icon="el-icon-upload">上传附件</el-button>
			</q-upload-file>
		</div>

		<div class="upload-item">
			<h4>图片(已开启拖拽排序)</h4>
			<q-upload-multiple v-model="state.fileurl2" :apiObj="state.uploadApi" draggable :limit="3" tip="最多上传3个文件,单个文件不要超过10M,请上传图像格式文件"></q-upload-multiple>
		</div>

		<div class="upload-item">
			<h4>单张图片</h4>
			<el-space wrap :size="8">
				<q-upload v-model="state.fileurl3" :apiObj="state.uploadApi"></q-upload>
				<q-upload v-model="state.fileurl4" :apiObj="state.uploadApi" title="自定义标题" icon="el-icon-picture"></q-upload>
				<q-upload v-model="state.fileurl5" :apiObj="state.uploadApi" accept="image/jpg,image/png" :on-success="success" :width="220">
					<div class="custom-empty">
						<el-icon><el-icon-upload /></el-icon>
						<p>自定义插槽</p>
					</div>
				</q-upload>
				<q-upload v-model="state.fileurl6" :apiObj="state.uploadApi" round icon="el-icon-avatar" title="圆形"></q-upload>
				<q-upload v-model="state.fileurl7" :apiObj="state.uploadApi" title="开启剪裁" :cropper="true" :compress="1" :aspectRatio="1/1"></q-upload>
			</el-space>
		</div>

		<div class="upload-item" style="border: none">
			<h4>表单验证</h4>
			<el-form ref="formRef" :model="state.form" :rules="state.rules" label-width="100px">
				<el-form-item label="身份证" required>
					<el-space wrap :size="8">
						<el-form-item prop="file1">
							<q-upload v-model="state.form.file1" :apiObj="state.uploadApi" title="人像面"></q-upload>
						</el-form-item>
						<el-form-item prop="file2">
							<q-upload v-model="state.form.file2" :apiObj="state.uploadApi" title="国徽面"></q-upload>
						</el-form-item>
					</el-space>
				</el-form-item>
				<el-form-item label="其他凭证" prop="file3">
					<q-upload-multiple v-model="state.form.file3" :apiObj="state.uploadApi"></q-upload-multiple>
				</el-form-item>
				<el-form-item label="附件" prop="file4">
					<q-upload-file v-model="state.form.file4" :apiObj="state.uploadApi" :limit="1" drag>
						<el-icon class="el-icon--upload"><el-icon-upload-filled /></el-icon>
						<div class="el-upload__text">
							将文件拖到此处或<em>单击选择文件</em>
						</div>
					</q-upload-file>
				</el-form-item>
				<el-form-item label="日期" prop="date">
					<el-date-picker type="date" placeholder="选择日期" v-model="state.form.date"></el-date-picker>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="submitForm">保存</el-button>
					<el-button @click="resetForm">重置</el-button>
				</el-form-item>
			</el-form>
		</div>
	</q-container>
</template>

<script setup lang="ts" name="upload-test">
	import { reactive, ref, onMounted } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage } from 'element-plus';
	import { http } from '/@/utils/request';
	import config from '/@/config';

	const formRef = ref();
	const state = reactive({
		uploadApi: {
			name: "文件上传",
			post: async function(data:any, params = {}) {
				var req = new FormData();
				req.append('file', data.file);
				req.append('filename', data.file.name);
				req.append('path', 'upload/');

				return await http.post(config.FILE_URL, req, params);
			},
		},
		fileurlArr: [
			{
				name: '测试模板.xlsx',
				url: config.API_URL + 'files/test.xlsx'
			}
		],
		fileurl: config.API_URL + "files/test.xlsx," + config.API_URL + "files/test.docx",
		fileurl2: config.API_URL + "images/head.jpg," + config.API_URL + "images/user.jpg",
		fileurl3: "images/logo.png",
		fileurl4: "",
		fileurl5: "",
		fileurl6: "",
		fileurl7: "",
		form: {
			file1: "",
			file2: "",
			file3: "",
			file4: "",
			date: ""
		},
		rules: {
			file1: [
				{required: true, message: '请上传', trigger: 'change'}
			],
			file2: [
				{required: true, message: '请上传', trigger: 'change'}
			],
			file3: [
				{required: true, message: '请上传', trigger: 'change'}
			],
			file4: [
				{required: true, message: '请上传附件', trigger: 'change'}
			],
			date: [
				{required: true, message: '请选择日期', trigger: 'change'}
			]
		}
	});

	const success = (response: any) => {
		ElMessage.success('上传成功');
		console.log("upload", response)
	};

	const submitForm = () => {
		formRef?.value.validate((valid: boolean) => {
			if (valid) {
				ElMessage.success('提交成功')
			}else{
				return false;
			}
		})
	};

	const resetForm = () => {
		formRef?.value.resetFields();
	}

</script>

<style scoped lang="scss">
	.upload-item {
		padding: 10px 20px;
		h4 {
			font-weight: bold;
			padding-bottom: 10px;
		}
		border-bottom: 1px dotted var(--el-border-color);;
	}

	.custom-empty {width: 100%;height: 100%;display: flex;flex-direction: column;align-items: center;justify-content: center;background: var(--el-color-primary-light-4);border-radius:5px;}
	.custom-empty i {font-size: 30px;color: #fff;}
	.custom-empty p {font-size: 12px;font-weight: normal;color: #fff; margin-top: 10px;}

	.imglist .el-col+.el-col {margin-left: 18px;}
</style>
