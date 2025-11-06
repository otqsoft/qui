<template>
    <div class="face-container" v-loading="state.loading">
        <div class="face-container-header">
            <el-upload
                    v-model:file-list="state.imageList"
                    :limit="1"
                    accept=".jpg, .jpeg, .png"
                    drag
                    :auto-upload="false"
                    :on-exceed="handleExceed"
                    ref="uploadRef"
            >
                <el-icon class="face-container-upload-ico">
                    <ele-UploadFilled />
                </el-icon>
                <div class="el-upload__text">
                    将文件拖到此处或<em>单击选择文件</em>
                </div>
            </el-upload>
        </div>

        <div class="face-container-body">
            <div style="height: 32px; ">
                <el-form :inline="true">
                    <el-form-item>
                        <el-button icon="ele-Upload" @click="doUpload">上传文件</el-button>
                    </el-form-item>
                </el-form>
            </div>

            <div class="face-container-body-img" >
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-image :src="state.param.image" v-if="state.param.image !==''"></el-image>
                    </el-col>
                    <el-col :span="12">
                        <el-form ref="formRef" :model="state.param" :rules="state.rules" v-if="state.param.image !== ''" label-width="70px" style="max-width: 300px">
                            <el-form-item label="姓名：" prop="name">
                                <el-input v-model="state.param.name" />
                            </el-form-item>
                            <el-form-item label="年龄：">
                                <el-input v-model="state.param.age" />
                            </el-form-item>
                            <el-form-item label="性别：">
                                <el-select v-model="state.param.sex">
                                    <el-option value="男"></el-option>
                                    <el-option value="女"></el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="模型：">
                                <el-select v-model="state.param.model">
                                    <el-option label="HOG 模型" value='hog' />
                                    <el-option label="CNN 模型" value='cnn' />
                                </el-select>
                            </el-form-item>
                            <el-form-item>
                                <el-button icon="ele-Check" type="primary" @click="doCommit">保存</el-button>
                            </el-form-item>
                        </el-form>
                    </el-col>
                </el-row>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts" name="ai_face_enter">
	import { reactive, ref, unref } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage, genFileId } from 'element-plus';
	import type { UploadRawFile } from 'element-plus';
	import { uplaodFile, getAIFaceData, getAIData } from '/@/api/ai';

	const uploadRef = ref();
    const formRef = ref<HTMLElement | null>(null);
	const state = reactive({
		loading: false,
		imageList: [],
		result: {},
		param: {
			kind: 8001,
			image: '',
			model: 'hog',
			save: 'Y',
            name: '',
            age: '',
            sex: '男',
		},
        rules: {
            name: [{ required: true, message: '名称不能为空', trigger: 'blur' }],
        }
	});

	const doUpload = () => {
		if(state.imageList.length <= 0){
			ElMessage.warning("请先选择图片文件");
			return;
		}

		// 上传文件
		uplaodFile(state.imageList[0]['raw'], 'images/face/', state.imageList[0]['name']).then((res) => {
			if(res.code === 0){
				state.param.image = res.data.url;
			}else{
				ElMessage.error(res.msg);
				return;
			}
		})
	}

	const doCommit = () => {
		if(state.imageList.length <= 0 || state.param.image == ''){
			ElMessage.warning("请先上传文件");
			return;
		}

        const formWrap = unref(formRef) as any;
        if (!formWrap) return;
        formWrap.validate((valid: boolean) => {
            if (valid) {
                state.loading = true;
                state.result = "";
                getAIFaceData(state.param).then((res) => {
                    console.log("face", res)
                    state.loading = false;
                    if(res.state === '0')
                        ElMessage.info(res.msg);
                    else
                        ElMessage.error(res.msg);
                })
            }
        });

        setTimeout(() => {
            state.loading = false;
        }, 5000);
	};

	const handleExceed = (files: any, uploadFiles:any) => {
		uploadRef.value!.clearFiles();

		const file = files[0] as UploadRawFile;
		file.uid = genFileId();
		uploadRef.value!.handleStart(file);
		state.param.image = '';
		state.result = '';
	};
</script>

<style scoped lang="scss">
    .face-container {
        &-header {
            padding: 5px 15px;
        }
        &-upload-ico {
            font-size: 42px;
            &:hover {
                color: var(--el-color-primary);
            }
        }

        &-body {
            width: 100%;
            padding: 0 15px;
            &-img {
                padding-top: 25px;
                display: flex;
                justify-content: center;
                align-items: center;

                h4 {
                    height: 32px;
                }
            }
            span {
                padding-left: 15px;
                font-size: 14px;
            }
        }
    }
</style>