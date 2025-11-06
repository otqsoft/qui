<template>
    <q-container :cardMode="getCardMode()" class="target-container" v-loading="state.loading">
        <div class="target-container-header">
            <el-upload
                    v-model:file-list="state.imageList"
                    :limit="1"
                    accept=".jpg, .jpeg, .png"
                    drag
                    :auto-upload="false"
                    :on-exceed="handleExceed"
                    ref="uploadRef"
            >
                <el-icon class="target-container-upload-ico">
                    <ele-UploadFilled />
                </el-icon>
                <div class="el-upload__text">
                    将文件拖到此处或<em>单击选择文件</em>
                </div>
            </el-upload>
        </div>

        <div class="target-container-body">
            <div>
                <el-form :inline="true" :model="state.param" ref="formRef">
                    <el-form-item>
                        <el-button icon="ele-Upload" @click="doUpload">上传文件</el-button>
                    </el-form-item>
                    <el-form-item>
                        <el-button icon="ele-Check" type="primary" @click="doCommit">开始识别</el-button>
                    </el-form-item>
                    <el-form-item>
                        <span>{{ state.desc }} </span>
                    </el-form-item>
                </el-form>
            </div>

            <div class="target-container-body-img" >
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

<script setup lang="ts" name="ai_safe">
	import { reactive, ref, onMounted } from 'vue';
    import { useRoute, useRouter } from 'vue-router';
	import { getCardMode } from '/@/utils/common';
	import { ElMessage, genFileId } from 'element-plus';
	import type { UploadRawFile } from 'element-plus';
	import { uplaodFile, getAISafeData, getAIData } from '/@/api/ai';
    import ResultView from '/@/views/ai/component/index.vue';

	const uploadRef = ref();
    const resultRef = ref();
    const route = useRoute();
	const state = reactive({
		loading: false,
		imageList: [],
		result: '',
        desc: '',
        url: '',
		param: {
			kind: 5101,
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
		uplaodFile(state.imageList[0]['raw'], 'images/safe/', state.imageList[0]['name']).then((res) => {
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
        getAISafeData(state.param).then((res) => {
			console.log("safe", res)

            state.result = res.more || {};
            resultRef.value.setValue(state.result, res);
            if(res.url){
                state.url = res.url + '?' + Math.random()
            }else{
                state.url = '/images/404.png'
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
        state.url = '';
		state.result = '';
	};

    onMounted(() => {
    	// 根据路由自动生成识别目标类型
        if(route.name === 'safe_hat'){
        	// 是否佩戴安全帽识别
        	state.param.kind = 9001;
        	state.desc = '';
        }else if(route.name === 'safe_mask'){
        	// 是否佩戴口罩识别
            state.param.kind = 9003;
            state.desc = '';
        }else if(route.name === 'safe_vest'){
            // 是否佩戴安全背心识别
            state.param.kind = 9005;
            state.desc = '';
        }else if(route.name === 'safe_all') {
            // 所有目录识别
            state.param.kind = 9007;
            state.desc = '可识别：人、安全帽、口罩、安全背心、安全锥、挖掘机、车辆';
        }
    });
</script>

<style scoped lang="scss">
    .target-container {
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
            display: flex;
            flex-direction: column;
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
                font-size: 14px;
            }
        }
    }
</style>