<template>
    <q-container :cardMode="getCardMode()" class="pose-container" v-loading="state.loading">
        <div class="pose-container-header">
            <el-upload
                    v-model:file-list="state.imageList"
                    :limit="1"
                    accept=".jpg, .jpeg, .png"
                    drag
                    :auto-upload="false"
                    :on-exceed="handleExceed"
                    ref="uploadRef"
            >
                <el-icon class="pose-container-upload-ico">
                    <ele-UploadFilled />
                </el-icon>
                <div class="el-upload__text">
                    将文件拖到此处或<em>单击选择文件</em>
                </div>
            </el-upload>
        </div>

        <div class="pose-container-body">
            <div style="height: 32px; ">
                <el-form :inline="true" :model="state.param" ref="formRef">
                    <el-form-item>
                        <el-button icon="ele-Upload" @click="doUpload">
                            上传文件
                        </el-button>
                    </el-form-item>
                    <el-form-item label="模型" prop="kind" style="width:200px">
                        <el-select v-model="state.param.kind">
                            <el-option label="OPENCV HOG" value='2001' />
                            <el-option label="OPENCV POSE" value='2002' />
                            <el-option label="OPENCV 自定义" value='2003' />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button icon="ele-Check" type="primary" @click="doCommit">
                            开始识别
                        </el-button>
                    </el-form-item>
                </el-form>
            </div>

            <div class="pose-container-body-img" >
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-image :src="state.url" v-if="state.url !==''"></el-image>
                    </el-col>
                    <el-col :span="12">
                        <ResultView ref="resultRef" v-show="state.result !== ''"/>
                    </el-col>
                </el-row>
            </div>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="ai_pose">
	import { reactive, ref } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage, genFileId } from 'element-plus';
	import type { UploadRawFile } from 'element-plus';
	import { uplaodFile, getAIPoseData, getAIData } from '/@/api/ai';
    import ResultView from '/@/views/ai/component/index.vue';

	const uploadRef = ref();
	const resultRef = ref();
	const state = reactive({
		loading: false,
		imageList: [],
		result: "",
        url: "",
		param: {
			kind: '2001',
			image: '',
			save: 'Y'
		}
	});

	const doUpload = () => {
		if(state.imageList.length <= 0){
			ElMessage.warning("请先选择图片文件");
			return;
		}

		// 上传文件
		uplaodFile(state.imageList[0]['raw'], 'images/pose/', state.imageList[0]['name']).then((res) => {
			if(res.code === 0){
				state.param.image = res.data.url;
				state.url = res.data.url;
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

		state.loading = true;
		state.result = "";
        getAIPoseData(state.param).then((res) => {
			console.log("pose", res)

            let num = res.num || 0;
            state.result = '识别到' + num + '个人物(关键节点)';
            resultRef.value.setValue(state.result, res);

            if(res.num > 0){
                state.url = res.url + '?' + Math.random();
            }

			state.loading = false;
		});

        setTimeout(() => {
            state.loading = false;
        }, 10000);
	};

	const handleExceed = (files: any, uploadFiles:any) => {
		uploadRef.value!.clearFiles();

		const file = files[0] as UploadRawFile;
		file.uid = genFileId();
		uploadRef.value!.handleStart(file);
		state.param.image = '';
        state.url = '';
		state.result = '';
	};
</script>

<style scoped lang="scss">
    .pose-container {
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