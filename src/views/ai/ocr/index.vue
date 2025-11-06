<template>
    <q-container :cardMode="getCardMode()" class="ocr-container" v-loading="state.loading">
        <div class="ocr-container-header">
            <el-upload
                    v-model:file-list="state.imageList"
                    :limit="1"
                    accept=".jpg, .jpeg, .png"
                    drag
                    :auto-upload="false"
                    :on-exceed="handleExceed"
                    ref="uploadRef"
            >
                <el-icon class="ocr-container-upload-ico">
                    <ele-UploadFilled />
                </el-icon>
                <div class="el-upload__text">
                    将文件拖到此处或<em>单击选择文件</em>
                </div>
            </el-upload>
        </div>

        <div class="ocr-container-body">
            <div>
                <el-form :inline="true" :model="state.param" ref="formRef">
                    <el-form-item>
                        <el-button icon="ele-Upload" @click="doUpload">
                            上传文件
                        </el-button>
                    </el-form-item>
                    <el-form-item label="识别类型" prop="kind" style="width:220px">
                        <el-select v-model="state.param.kind">
                            <el-option label="Tesseract-OCR" value='7001' />
                            <el-option label="百度识别" value='7002' />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="识别语言" pros="lang" style="width:200px">
                        <el-select v-model="state.param.lang">
                            <el-option label="识别中文" value='chi_sim' />
                            <el-option label="识别英文" value='eng' />
                            <el-option label="识别数字" value='num' />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button icon="ele-Check" type="primary" @click="doCommit">
                            提取文字
                        </el-button>
                    </el-form-item>
                </el-form>
            </div>

            <div class="ocr-container-body-img" >
                <el-row :gutter="15">
                    <el-col :span="12">
                        <el-image style="width: 100%" :src="state.param.image" v-if="state.param.image !==''"></el-image>
                    </el-col>
                    <el-col :span="12">
                        <ResultView ref="resultRef" v-show="state.result !== ''"/>
                    </el-col>
                </el-row>
            </div>
        </div>
    </q-container>
</template>

<script setup lang="ts" name="ai_image_ocr">
	import { reactive, ref } from 'vue';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage, genFileId } from 'element-plus';
    import type { UploadRawFile } from 'element-plus';
    import { uplaodFile, getAIOcrData, getAIData } from '/@/api/ai';
    import ResultView from '/@/views/ai/component/index.vue';

    const uploadRef = ref();
    const resultRef = ref();
	const state = reactive({
		loading: false,
		imageList: [],
		result: "",
		param: {
			kind: '7001',
			image: '',
            lang: 'chi_sim'
		}
	});

	const doUpload = () => {
		if(state.imageList.length <= 0){
			ElMessage.warning("请先选择图片文件");
			return;
		}

		// 上传文件
		uplaodFile(state.imageList[0]['raw'], 'images/ocr/', state.imageList[0]['name']).then((res) => {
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

        state.loading = true;
        state.result = "";
        getAIOcrData(state.param).then((res) => {
            console.log("ocr", res)
            let data = res.data || {};
            if(state.param.kind === '7001'){
				state.result = JSON.stringify(data).replace("\n", "<br/>");
                resultRef.value.setValue(state.result, res);
            }else{
                var s = "";
                data.words_result?.forEach((item:any) => {
                    s += item.words + '<br/>';
                })
                state.result = s;
				resultRef.value.setValue(s, res);
            }

            state.loading = false;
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
    .ocr-container {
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